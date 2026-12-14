import Capacitor
import UIKit

final class GameViewController: CAPBridgeViewController {
    override func capacitorDidLoad() {
        bridge?.registerPluginInstance(TonightWidgetPlugin())
        if #available(iOS 26.0, *) {
            bridge?.registerPluginInstance(GameTabBarPlugin())
        }
    }
}

@available(iOS 26.0, *)
@objc(GameTabBarPlugin)
final class GameTabBarPlugin: CAPPlugin, CAPBridgedPlugin {
    let identifier = "GameTabBarPlugin"
    let jsName = "DustgameTabBar"
    let pluginMethods: [CAPPluginMethod] = [
        CAPPluginMethod(name: "update", returnType: CAPPluginReturnPromise),
    ]

    private var tabBar: GameTabBar?

    @objc func update(_ call: CAPPluginCall) {
        let selection = call.getString("selected")
        let visible = call.getBool("visible", false)
        let titles = call.getArray("titles", String.self) ?? []
        let reduceMotion = call.getBool("reduceMotion", false)
        DispatchQueue.main.async { [self] in
            guard let host = self.bridge?.viewController?.view, titles.count == GameTabBar.pages.count else {
                call.reject("The game tab bar could not be configured.")
                return
            }

            if self.tabBar == nil {
                let bar = GameTabBar { [weak self] page in
                    self?.notifyListeners("select", data: ["page": page])
                }
                bar.attach(to: host)
                self.tabBar = bar
            }

            self.tabBar?.update(selection: selection, visible: visible, titles: titles, reduceMotion: reduceMotion)
            call.resolve()
        }
    }
}

@available(iOS 26.0, *)
private final class GameTabBar: UIVisualEffectView {
    static let pages = ["room", "collection", "storage", "shop"]

    private let buttons: [GameTabButton]
    private let highlight = UIVisualEffectView()
    private lazy var tapFeedback = UIImpactFeedbackGenerator(style: .soft, view: self)
    private weak var selectedButton: GameTabButton?
    private weak var hoveredButton: GameTabButton?
    private var reduceMotion = false

    init(onSelect: @escaping (String) -> Void) {
        buttons = Self.pages.map { GameTabButton(page: $0) }
        let glass = UIGlassEffect()
        glass.isInteractive = true
        super.init(effect: glass)
        cornerConfiguration = .capsule()
        overrideUserInterfaceStyle = .dark

        let highlightGlass = UIGlassEffect(style: .clear)
        highlightGlass.tintColor = UIColor(red: 0.64, green: 0.78, blue: 1, alpha: 0.20)
        highlight.effect = highlightGlass
        highlight.cornerConfiguration = .capsule()
        highlight.isUserInteractionEnabled = false
        highlight.isHidden = true
        contentView.addSubview(highlight)

        let row = UIStackView(arrangedSubviews: buttons)
        row.distribution = .fillEqually
        row.spacing = 3
        row.translatesAutoresizingMaskIntoConstraints = false
        contentView.addSubview(row)
        NSLayoutConstraint.activate([
            row.topAnchor.constraint(equalTo: contentView.topAnchor, constant: 4),
            row.bottomAnchor.constraint(equalTo: contentView.bottomAnchor, constant: -4),
            row.leadingAnchor.constraint(equalTo: contentView.leadingAnchor, constant: 4),
            row.trailingAnchor.constraint(equalTo: contentView.trailingAnchor, constant: -4),
        ])
        row.addGestureRecognizer(UIHoverGestureRecognizer(target: self, action: #selector(hoverChanged(_:))))
        for (page, button) in zip(Self.pages, buttons) {
            button.addAction(UIAction { [weak self] _ in self?.tapFeedback.prepare() }, for: .touchDown)
            button.addAction(UIAction { [weak self] action in
                guard let self, let button = action.sender as? UIButton else { return }
                let center = self.convert(button.center, from: button.superview)
                self.tapFeedback.impactOccurred(at: center)
                onSelect(page)
            }, for: .primaryActionTriggered)
            button.highlightChanged = { [weak self] in self?.positionHighlight(animated: true) }
        }
    }

    required init?(coder: NSCoder) {
        fatalError("GameTabBar requires an onSelect handler")
    }

    override func layoutSubviews() {
        super.layoutSubviews()
        positionHighlight(animated: false)
    }

    func attach(to host: UIView) {
        isHidden = true
        translatesAutoresizingMaskIntoConstraints = false
        host.addSubview(self)
        let safeArea = host.safeAreaLayoutGuide
        // Height and bottom offset match the system iOS 26 floating tab bar (measured from
        // UITabBarController on iPhone): 62pt tall, 21pt above the screen edge (safe-area bottom - 13,
        // never less than 8). The width stays compact for four icon-only tabs (~64pt each).
        // mobile/tab-bar.mjs mirrors the height and bottom offset in --floating-nav-height /
        // --floating-nav-bottom so the web layout lines up.
        let preferredWidth = widthAnchor.constraint(equalToConstant: 272)
        preferredWidth.priority = .defaultHigh
        let intoSafeArea = bottomAnchor.constraint(equalTo: safeArea.bottomAnchor, constant: 13)
        intoSafeArea.priority = .defaultHigh
        NSLayoutConstraint.activate([
            preferredWidth,
            widthAnchor.constraint(lessThanOrEqualTo: safeArea.widthAnchor, constant: -42),
            centerXAnchor.constraint(equalTo: safeArea.centerXAnchor),
            intoSafeArea,
            bottomAnchor.constraint(lessThanOrEqualTo: host.bottomAnchor, constant: -8),
            heightAnchor.constraint(equalToConstant: 62),
        ])
    }

    func update(selection: String?, visible: Bool, titles: [String], reduceMotion: Bool) {
        let wasVisible = !isHidden
        isHidden = !visible
        self.reduceMotion = reduceMotion
        if !visible { hoveredButton = nil }
        selectedButton = nil
        for (index, button) in buttons.enumerated() {
            let selected = Self.pages[index] == selection
            button.accessibilityLabel = titles[index]
            button.setTabSelected(selected)
            if selected {
                selectedButton = button
            }
        }
        positionHighlight(animated: wasVisible)
    }

    @objc private func hoverChanged(_ gesture: UIHoverGestureRecognizer) {
        switch gesture.state {
        case .began, .changed:
            hoveredButton = buttons.first { $0.bounds.contains(gesture.location(in: $0)) }
        default:
            hoveredButton = nil
        }
        positionHighlight(animated: true)
    }

    private func positionHighlight(animated: Bool) {
        let pressedButton = buttons.first(where: \.isHighlighted)
        guard !isHidden, let button = pressedButton ?? hoveredButton ?? selectedButton, !button.bounds.isEmpty else {
            highlight.isHidden = true
            return
        }

        let allowMotion = !reduceMotion && !UIAccessibility.isReduceMotionEnabled
        let inset: CGFloat = allowMotion && pressedButton != nil ? -2 : 1
        // The pressed highlight grows, but never past the bar's 4pt inner padding at either end.
        let frame = contentView.convert(button.bounds, from: button).insetBy(dx: inset, dy: inset)
            .intersection(contentView.bounds.insetBy(dx: 4, dy: 4))
        let wasVisible = !highlight.isHidden
        highlight.isHidden = false
        guard frame != highlight.frame else { return }

        if animated && wasVisible && allowMotion {
            UIView.animate(
                withDuration: 0.28,
                delay: 0,
                usingSpringWithDamping: 0.8,
                initialSpringVelocity: 0,
                options: [.beginFromCurrentState, .allowUserInteraction]
            ) {
                self.highlight.frame = frame
            }
        } else {
            highlight.frame = frame
        }
    }
}

@available(iOS 26.0, *)
private final class GameTabButton: UIButton {
    private let tabIcon: UIImageView
    var highlightChanged: (() -> Void)?

    init(page: String) {
        tabIcon = UIImageView(image: UIImage(named: "GameTab-\(page)")?.withRenderingMode(.alwaysTemplate))
        super.init(frame: .zero)
        accessibilityIdentifier = "game-tab-\(page)"
        tabIcon.tintColor = .label
        tabIcon.isAccessibilityElement = false
        tabIcon.isUserInteractionEnabled = false
        tabIcon.translatesAutoresizingMaskIntoConstraints = false
        addSubview(tabIcon)
        NSLayoutConstraint.activate([
            tabIcon.centerXAnchor.constraint(equalTo: centerXAnchor),
            tabIcon.centerYAnchor.constraint(equalTo: centerYAnchor),
        ])
    }

    required init?(coder: NSCoder) {
        fatalError("GameTabButton requires a page")
    }

    func setTabSelected(_ selected: Bool) {
        guard accessibilityTraits.contains(.selected) != selected else { return }
        tabIcon.tintColor = selected ? UIColor(red: 0.66, green: 0.81, blue: 1, alpha: 1) : .label
        if selected {
            accessibilityTraits.insert(.selected)
        } else {
            accessibilityTraits.remove(.selected)
        }
    }

    override var isHighlighted: Bool {
        didSet {
            if oldValue != isHighlighted { highlightChanged?() }
        }
    }
}
