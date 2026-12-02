import SwiftUI
import WidgetKit

// MARK: - 오늘 밤 별자리 (web/constellation.mjs와 같은 계산)

/// 서울 밤하늘에서 고르는 네 별자리. 좌표는 J2000 적경(시)·적위(도), 선은 그리는 순서.
struct NightFigure {
    let name: String
    let english: String
    let stars: [(ra: Double, dec: Double)]
    let edges: [(Int, Int)]

    static let all: [NightFigure] = [
        NightFigure(name: "카시오페이아자리", english: "Cassiopeia",
                    stars: [(0.153, 59.15), (0.675, 56.54), (0.945, 60.72), (1.43, 60.24), (1.907, 63.67)], edges: []),
        NightFigure(name: "사자자리", english: "Leo",
                    stars: [(10.14, 11.97), (10.12, 16.76), (10.33, 19.84), (10.28, 23.42), (9.88, 26.01), (9.76, 23.77)], edges: []),
        NightFigure(name: "백조자리", english: "Cygnus",
                    stars: [(20.69, 45.28), (20.37, 40.26), (19.51, 27.96), (19.75, 45.13), (20.77, 33.97)],
                    edges: [(0, 1), (1, 2), (3, 1), (1, 4)]),
        NightFigure(name: "오리온자리", english: "Orion",
                    stars: [(5.92, 7.41), (5.42, 6.35), (5.53, -0.3), (5.60, -1.20), (5.68, -1.94), (5.80, -9.67), (5.24, -8.20)],
                    edges: [(0, 1), (1, 2), (2, 3), (3, 4), (4, 0), (4, 5), (5, 6), (6, 2)]),
    ]

    var lines: [(Int, Int)] {
        edges.isEmpty ? (1..<stars.count).map { ($0 - 1, $0) } : edges
    }

    /// day(한국 날짜)의 밤에 가장 높이 뜨는 별자리.
    static func tonight(_ day: KoreanDay) -> NightFigure {
        let rad = Double.pi / 180, lat = 37.57 * rad
        let days = (day.noonUTC.timeIntervalSince1970 * 1000 - 946_728_000_000) / 86_400_000
        let angle = 280.46061837 + 360.98564736629 * days + 126.98
        func lowest(_ figure: NightFigure) -> Double {
            figure.stars.map { star in
                sin(lat) * sin(star.dec * rad) + cos(lat) * cos(star.dec * rad) * cos((angle - star.ra * 15) * rad)
            }.min() ?? -1
        }
        return all.dropFirst().reduce(all[0]) { best, next in lowest(next) > lowest(best) ? next : best }
    }

    /// 100×64 상자 안의 점 위치.
    var points: [CGPoint] {
        let rad = Double.pi / 180
        let raw = stars.map { CGPoint(x: -$0.ra * 15 * cos(stars[0].dec * rad), y: -$0.dec) }
        let xs = raw.map(\.x), ys = raw.map(\.y)
        let minX = xs.min()!, minY = ys.min()!
        let scale = min(88 / (xs.max()! - minX), 52 / (ys.max()! - minY))
        return raw.map { CGPoint(x: 6 + ($0.x - minX) * scale, y: 6 + ($0.y - minY) * scale) }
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
    struct Night: Decodable { let counts: [String: Int] }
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

    init(date: Date, payload: TonightPayload?) {
        let day = KoreanDay(date)
        self.date = date
        self.day = day
        english = payload?.language == "en"
        figure = NightFigure.tonight(day)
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
        let entries = [TonightEntry(date: now, payload: payload)] + midnights.map { TonightEntry(date: $0, payload: payload) }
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
