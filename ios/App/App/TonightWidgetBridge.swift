import Capacitor
import UIKit
import WidgetKit

/// 게임(JS)이 만든 '오늘 밤' 요약을 앱 그룹 저장소에 쓰고 위젯을 갱신한다.
enum TonightWidgetStore {
    static let appGroup = "group.io.github.crazyjamy.dustgame"
    static let payloadKey = "tonight.payload"
    static let widgetKind = "TonightWidget"
    static let urlScheme = "dustgame"

    /// 위젯을 눌러 앱이 처음 열렸을 때 JS가 준비되기 전까지 보관한다.
    static var pendingRoute: String?

    static func route(from url: URL) -> String? {
        guard url.scheme == urlScheme, let host = url.host, host == "monthly-stories" else { return nil }
        return host
    }
}

@objc(TonightWidgetPlugin)
final class TonightWidgetPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "TonightWidgetPlugin"
    let jsName = "DustgameWidget"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise),
        CAPPluginMethod(name: "takeLaunchRoute", returnType: CAPPluginReturnPromise),
    ]

    override func load() {
        NotificationCenter.default.addObserver(
            self, selector: #selector(openRoute(_:)), name: .tonightWidgetOpen, object: nil)
    }

    @objc func update(_ call: CAPPluginCall) {
        guard let payload = call.getString("payload"),
              let defaults = UserDefaults(suiteName: TonightWidgetStore.appGroup) else {
            call.reject("The widget summary could not be saved.")
            return
        }
        if defaults.string(forKey: TonightWidgetStore.payloadKey) != payload {
            defaults.set(payload, forKey: TonightWidgetStore.payloadKey)
            WidgetCenter.shared.reloadTimelines(ofKind: TonightWidgetStore.widgetKind)
        }
        call.resolve()
    }

    @objc func takeLaunchRoute(_ call: CAPPluginCall) {
        let route = TonightWidgetStore.pendingRoute
        TonightWidgetStore.pendingRoute = nil
        call.resolve(["route": route ?? ""])
    }

    @objc private func openRoute(_ note: Notification) {
        guard let route = note.object as? String else { return }
        TonightWidgetStore.pendingRoute = nil
        notifyListeners("open", data: ["route": route])
    }
}

extension Notification.Name {
    static let tonightWidgetOpen = Notification.Name("TonightWidgetOpen")
}
