import SwiftUI
import WidgetKit

// MARK: - 오늘 밤 별자리 (web/constellation.mjs와 같은 계산)

/// The bundled catalogue is the same static JSON array exported to the web game.
struct NightFigure: Decodable {
    struct Star: Decodable {
        let ra: Double, dec: Double, magnitude: Double

        init(from decoder: Decoder) throws {
            var values = try decoder.unkeyedContainer()
            ra = try values.decode(Double.self)
            dec = try values.decode(Double.self)
            magnitude = try values.decodeIfPresent(Double.self) ?? 7
        }
    }
    let name: String
    let english: String
    let stars: [Star]
    let edges: [[Int]]

    static let all: [NightFigure] = {
        let url = Bundle.main.url(forResource: "constellation-catalog", withExtension: "mjs")!
        let module = try! String(contentsOf: url, encoding: .utf8)
        let json = module.dropFirst("export default ".count)
        return try! JSONDecoder().decode([NightFigure].self, from: Data(json.utf8))
    }()

    var lines: [(Int, Int)] { edges.map { ($0[0], $0[1]) } }

    /// 100×64 상자 안의 점 위치.
    var points: [CGPoint] {
        let rad = Double.pi / 180
        let raw = stars.map { star in
            let delta = (star.ra - stars[0].ra + 36).truncatingRemainder(dividingBy: 24) - 12
            return CGPoint(x: -delta * 15 * cos(stars[0].dec * rad), y: -star.dec)
        }
        let xs = raw.map(\.x), ys = raw.map(\.y)
        let minX = xs.min()!, minY = ys.min()!
        let scale = min(88 / (xs.max()! - minX), 52 / (ys.max()! - minY))
        return raw.map { CGPoint(x: 6 + ($0.x - minX) * scale, y: 6 + ($0.y - minY) * scale) }
    }
}

/// Replay the same annual calendar as the game, sharing work across timeline entries.
final class NightRotation {
    private let recentDays = 30
    private static let landmarks = NightFigure.all.map { $0.stars.sorted { $0.magnitude < $1.magnitude }.prefix(3) }
    private var year: Int?
    private var picks = [Int]()
    private var counts = Array(repeating: 0, count: NightFigure.all.count)

    func tonight(_ day: KoreanDay) -> NightFigure {
        let offset = KoreanDay.calendar.ordinality(of: .day, in: .year, for: day.noonUTC)! - 1
        if year != day.year {
            year = day.year
            picks.removeAll(keepingCapacity: true)
            counts = counts.map { _ in 0 }
        }
        let january = day.noonUTC.timeIntervalSince1970 - Double(offset) * 86400
        while picks.count <= offset {
            let index = picks.count
            let best = select(noon: january + Double(index) * 86400)
            picks.append(best)
            counts[best] += 1
            if index >= recentDays { counts[picks[index - recentDays]] -= 1 }
        }
        return NightFigure.all[picks[offset]]
    }

    private func select(noon: TimeInterval) -> Int {
        let rad = Double.pi / 180, lat = 37.57 * rad
        let days = (noon - 946_728_000) / 86_400
        let angle = 280.46061837 + 360.98564736629 * days + 126.98
        func altitude(_ star: NightFigure.Star) -> Double {
            asin(sin(lat) * sin(star.dec * rad)
                + cos(lat) * cos(star.dec * rad) * cos((angle - star.ra * 15) * rad)) / rad
        }
        var best = 0, bestCount = Int.max, bestScore = -Double.infinity
        for (index, figure) in NightFigure.all.enumerated() {
            let count = counts[index], landmarks = Self.landmarks[index]
            guard count <= bestCount, landmarks.allSatisfy({ altitude($0) >= 20 }),
                  figure.stars.filter({ altitude($0) >= 15 }).count * 2 >= figure.stars.count else { continue }
            let score = landmarks.reduce(0.0) { $0 + altitude($1) - 5 * $1.magnitude } / Double(landmarks.count)
            if count < bestCount || score > bestScore {
                best = index
                bestCount = count
                bestScore = score
            }
        }
        return best
    }
}

/// 게임과 같은 한국 시간(UTC+9) 날짜.
struct KoreanDay: Comparable {
    let year: Int, month: Int, day: Int

    static let calendar: Calendar = {
        var calendar = Calendar(identifier: .gregorian)
        calendar.timeZone = TimeZone(identifier: "Asia/Seoul")!
        return calendar
    }()

    init(_ date: Date) {
        let parts = Self.calendar.dateComponents([.year, .month, .day], from: date)
        year = parts.year!; month = parts.month!; day = parts.day!
    }

    init?(_ text: String) {
        let parts = text.split(separator: "-").compactMap { Int($0) }
        guard parts.count >= 2 else { return nil }
        year = parts[0]; month = parts[1]; day = parts.count > 2 ? parts[2] : 1
    }

    var noonUTC: Date {
        var utc = Calendar(identifier: .gregorian)
        utc.timeZone = TimeZone(identifier: "UTC")!
        return utc.date(from: DateComponents(year: year, month: month, day: day, hour: 12))!
    }

    var startDate: Date {
        Self.calendar.date(from: DateComponents(year: year, month: month, day: day))!
    }

    static func < (a: KoreanDay, b: KoreanDay) -> Bool {
        (a.year, a.month, a.day) < (b.year, b.month, b.day)
    }
}

// MARK: - 앱이 넘긴 요약 (mobile/tonight-widget-payload.mjs)

struct TonightPayload: Decodable {
    struct Night: Decodable { let counts: [String: Int]; let day: String?; let figure: String? }
    struct Monthly: Decodable {
        let from: String
        let id: String
        let name: String
        let nameEn: String
        let releaseMonth: String
        let credits: Int
    }
    let v: Int
    let language: String
    let night: Night
    let monthly: [Monthly]

    static let appGroup = "group.io.github.crazyjamy.dustgame"

    static func load() -> TonightPayload? {
        guard let text = UserDefaults(suiteName: appGroup)?.string(forKey: "tonight.payload"),
              let payload = try? JSONDecoder().decode(TonightPayload.self, from: Data(text.utf8)),
              payload.v == 1 else { return nil }
        return payload
    }
}

/// 월간 이야기: 1·7·14·21·28일에 한 편씩 공개, 별빛을 모은 만큼 열린다.
struct MonthlyProgress {
    static let releaseDays = [1, 7, 14, 21, 28]
    let name: String
    let opened: Int
    let credits: Int
    let nextRelease: KoreanDay?

    init?(_ payload: TonightPayload?, on day: KoreanDay, english: Bool) {
        guard let entry = payload?.monthly.last(where: { KoreanDay($0.from).map { $0 <= day } ?? false }),
              let release = KoreanDay(entry.releaseMonth) else { return nil }
        let thisMonth = (day.year, day.month), releaseMonth = (release.year, release.month)
        let due = thisMonth > releaseMonth ? 5 : thisMonth < releaseMonth ? 0
            : Self.releaseDays.filter { $0 <= day.day }.count
        name = english ? entry.nameEn : entry.name
        credits = min(entry.credits, 5)
        opened = min(due, credits)
        if thisMonth == releaseMonth, let next = Self.releaseDays.first(where: { $0 > day.day }) {
            nextRelease = KoreanDay("\(day.year)-\(day.month)-\(next)")
        } else {
            nextRelease = nil
        }
    }
}

// MARK: - 타임라인

struct TonightEntry: TimelineEntry {
    let date: Date
    let figure: NightFigure
    let count: Int
    let monthly: MonthlyProgress?
    let english: Bool
    let day: KoreanDay

    var total: Int { figure.stars.count }
    var complete: Bool { count >= total }
    var figureName: String { english ? figure.english : figure.name }

    init(date: Date, payload: TonightPayload?, rotation: NightRotation = NightRotation()) {
        let day = KoreanDay(date)
        self.date = date
        self.day = day
        english = payload?.language == "en"
        if let saved = payload?.night, let date = saved.day, KoreanDay(date) == day,
           let recorded = NightFigure.all.first(where: { $0.name == saved.figure }) {
            figure = recorded
        } else {
            figure = rotation.tonight(day)
        }
        count = min(payload?.night.counts[figure.name] ?? 0, figure.stars.count)
        monthly = MonthlyProgress(payload, on: day, english: english)
    }
}

struct TonightProvider: TimelineProvider {
    func placeholder(in context: Context) -> TonightEntry {
        TonightEntry(date: Date(), payload: nil)
    }

    func getSnapshot(in context: Context, completion: @escaping (TonightEntry) -> Void) {
        completion(TonightEntry(date: Date(), payload: TonightPayload.load()))
    }

    /// 오늘과 이후 7일의 한국 자정마다 별자리·공개 회차를 다시 계산한다.
    func getTimeline(in context: Context, completion: @escaping (Timeline<TonightEntry>) -> Void) {
        let payload = TonightPayload.load()
        let now = Date()
        let start = KoreanDay(now).startDate
        let midnights = (1...7).compactMap { KoreanDay.calendar.date(byAdding: .day, value: $0, to: start) }
        let rotation = NightRotation()
        let entries = ([now] + midnights).map { TonightEntry(date: $0, payload: payload, rotation: rotation) }
        completion(Timeline(entries: entries, policy: .atEnd))
    }
}

// MARK: - 화면 (디자인 가이드의 토큰)

enum Tone {
    static let surface = Color(red: 0x16 / 255, green: 0x1A / 255, blue: 0x1F / 255)
    static let textPrimary = Color(red: 0xEE / 255, green: 0xF5 / 255, blue: 0xFB / 255)
    static let textSecondary = Color(red: 0xA4 / 255, green: 0xAB / 255, blue: 0xB4 / 255)
    static let brand = Color(red: 0x8D / 255, green: 0xBD / 255, blue: 0xFF / 255)
    static let gold = Color(red: 0xF1 / 255, green: 0xD3 / 255, blue: 0x97 / 255)
}

struct FigureArt: View {
    let figure: NightFigure
    let count: Int
    let color: Color

    var body: some View {
        Canvas { context, size in
            let scale = min(size.width / 100, size.height / 64)
            let offset = CGPoint(x: (size.width - 100 * scale) / 2, y: (size.height - 64 * scale) / 2)
            let points = figure.points.map { CGPoint(x: offset.x + $0.x * scale, y: offset.y + $0.y * scale) }
            for (a, b) in figure.lines {
                var path = Path()
                path.move(to: points[a]); path.addLine(to: points[b])
                context.stroke(path, with: .color(color.opacity(max(a, b) < count ? 0.9 : 0.25)),
                               lineWidth: 1.25 * scale)
            }
            for (index, point) in points.enumerated() {
                let lit = index < count
                let r = (lit ? 3 : 2) * scale
                context.fill(Path(ellipseIn: CGRect(x: point.x - r, y: point.y - r, width: r * 2, height: r * 2)),
                             with: .color(color.opacity(lit ? 1 : 0.55)))
            }
        }
        .shadow(color: color.opacity(0.5), radius: 4)
        .accessibilityHidden(true)
    }
}

struct Copy {
    let english: Bool
    var tonight: String { english ? "Tonight" : "오늘 밤" }
    var starlight: String { english ? "Starlight" : "별빛" }
    var monthly: String { english ? "Monthly story" : "월간 이야기" }
    func opened(_ n: Int) -> String { english ? "\(n) / 5 open" : "\(n) / 5편 열림" }
    func next(_ day: KoreanDay) -> String {
        english ? "Next story \(Self.monthsEn[day.month - 1]) \(day.day)" : "다음 이야기 \(day.month)월 \(day.day)일"
    }
    func date(_ day: KoreanDay) -> String {
        english ? "\(Self.monthsEn[day.month - 1]) \(day.day)" : "\(day.month)월 \(day.day)일"
    }
    var complete: String { english ? "Complete" : "완성" }
    static let monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
}

struct TonightWidgetView: View {
    @Environment(\.widgetFamily) private var family
    let entry: TonightEntry

    private var copy: Copy { Copy(english: entry.english) }
    private var figureColor: Color { entry.complete ? Tone.gold : Tone.brand }
    private var lightText: String {
        entry.complete ? copy.complete : "\(entry.count) / \(entry.total)"
    }

    var body: some View {
        switch family {
        case .accessoryInline:
            Text("\(entry.figureName) · \(copy.starlight) \(entry.count)/\(entry.total)")
        case .accessoryCircular:
            Gauge(value: Double(entry.count), in: 0...Double(entry.total)) {
                Text(copy.starlight)
            } currentValueLabel: {
                Text("\(entry.count)")
            }
            .gaugeStyle(.accessoryCircularCapacity)
        case .accessoryRectangular:
            VStack(alignment: .leading, spacing: 2) {
                Text("\(copy.tonight) · \(entry.figureName)").font(.headline).widgetAccentable()
                Text("\(copy.starlight) \(entry.count)/\(entry.total)")
                if let monthly = entry.monthly {
                    Text("\(monthly.name) \(copy.opened(monthly.opened))").foregroundStyle(.secondary)
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)
        case .systemMedium:
            HStack(spacing: 16) {
                tonightColumn
                if let monthly = entry.monthly {
                    monthlyColumn(monthly)
                }
            }
        default:
            tonightColumn
        }
    }

    var tonightColumn: some View {
        VStack(alignment: .leading, spacing: 4) {
            HStack {
                Text(copy.tonight)
                Spacer(minLength: 4)
                Text(copy.date(entry.day))
            }
            .font(.system(size: 12, weight: .semibold))
            .foregroundStyle(Tone.textSecondary)
            FigureArt(figure: entry.figure, count: entry.count, color: figureColor)
                .frame(maxWidth: .infinity, maxHeight: .infinity)
            Text(entry.figureName)
                .font(.system(size: 16, weight: .bold))
                .foregroundStyle(Tone.textPrimary)
                .lineLimit(1).minimumScaleFactor(0.75)
            HStack(spacing: 4) {
                Text(copy.starlight).foregroundStyle(Tone.textSecondary)
                Text(lightText).foregroundStyle(figureColor).fontWeight(.semibold)
            }
            .font(.system(size: 13))
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }

    func monthlyColumn(_ monthly: MonthlyProgress) -> some View {
        VStack(alignment: .leading, spacing: 4) {
            Text(copy.monthly)
                .font(.system(size: 12, weight: .semibold))
                .foregroundStyle(Tone.textSecondary)
            Spacer(minLength: 0)
            Text(monthly.name)
                .font(.system(size: 16, weight: .bold))
                .foregroundStyle(Tone.textPrimary)
                .lineLimit(1).minimumScaleFactor(0.75)
            HStack(spacing: 6) {
                ForEach(0..<5, id: \.self) { index in
                    Circle()
                        .fill(index < monthly.opened ? Tone.brand
                              : index < monthly.credits ? Tone.brand.opacity(0.4) : Tone.textSecondary.opacity(0.25))
                        .frame(width: 8, height: 8)
                }
            }
            .padding(.vertical, 2)
            .accessibilityHidden(true)
            Text(copy.opened(monthly.opened))
                .font(.system(size: 13, weight: .semibold))
                .foregroundStyle(Tone.brand)
            if let next = monthly.nextRelease {
                Text(copy.next(next))
                    .font(.system(size: 12))
                    .foregroundStyle(Tone.textSecondary)
                    .lineLimit(1).minimumScaleFactor(0.8)
            }
        }
        .frame(maxWidth: .infinity, alignment: .leading)
    }
}

// MARK: - 위젯

struct TonightWidget: Widget {
    let kind = "TonightWidget"

    var body: some WidgetConfiguration {
        StaticConfiguration(kind: kind, provider: TonightProvider()) { entry in
            TonightWidgetView(entry: entry)
                .containerBackground(Tone.surface, for: .widget)
                .widgetURL(URL(string: "dustgame://monthly-stories"))
        }
        .configurationDisplayName("오늘 밤 별자리")
        .description("서울 밤하늘의 오늘 별자리와 모은 별빛, 월간 이야기의 열린 회차를 보여 줘요.")
        .supportedFamilies([.systemSmall, .systemMedium, .accessoryRectangular, .accessoryInline, .accessoryCircular])
    }
}

@main
struct TonightWidgetBundle: WidgetBundle {
    var body: some Widget {
        TonightWidget()
    }
}
