import BrandMark from "@/components/BrandMark";
import Icon from "@/components/Icon";
import LandingThemeToggle from "@/components/LandingThemeToggle";
import styles from "./LandingNavigation.module.css";

const menus = [
  {
    label: "Explore",
    description: "Find a world worth getting lost in.",
    links: [
      { label: "Stories & books", detail: "Novels, serials and new voices", href: "/catalog", icon: "book-open" as const },
      { label: "Comics", detail: "Visual stories, frame by frame", href: "/comics", icon: "image" as const },
      { label: "Interactive fiction", detail: "Stories shaped by your choices", href: "/catalog?type=Interactive", icon: "git-branch" as const },
    ],
  },
  {
    label: "Create",
    description: "Bring the story only you can tell.",
    links: [
      { label: "Creator studio", detail: "Your space to write and publish", href: "/creator", icon: "pen-line" as const },
      { label: "Start creating", detail: "Make a place for your ideas", href: "/onboarding", icon: "sparkles" as const },
    ],
  },
  {
    label: "Community",
    description: "Find readers and creators around the stories you love.",
    links: [
      { label: "Explore communities", detail: "Discover shared interests and story worlds", href: "/communities", icon: "users" as const },
    ],
  },
];

export default function LandingNavigation() {
  return (
    <nav className={styles.nav} aria-label="Main navigation">
      <div className={styles.inner}>
        <a href="/" aria-label="LYBRY home" className={styles.brand}><BrandMark size={34} /></a>

        <div className={styles.menus}>
          {menus.map((menu) => (
            <details className={styles.menu} key={menu.label}>
              <summary className={styles.menuTrigger}>
                {menu.label}
                <Icon name="chevron-right" size={14} className={styles.chevron} />
              </summary>
              <div className={styles.dropdown}>
                <p className={styles.dropdownEyebrow}>{menu.label}</p>
                <p className={styles.dropdownDescription}>{menu.description}</p>
                <div className={styles.dropdownLinks}>
                  {menu.links.map((link) => (
                    <a href={link.href} className={styles.dropdownLink} key={link.label}>
                      <span className={styles.linkIcon}><Icon name={link.icon} size={17} /></span>
                      <span className={styles.linkCopy}>
                        <strong>{link.label}</strong>
                        <small>{link.detail}</small>
                      </span>
                      <Icon name="chevron-right" size={15} className={styles.linkArrow} />
                    </a>
                  ))}
                </div>
              </div>
            </details>
          ))}
        </div>

        <div className={styles.actions}>
          <LandingThemeToggle />
          <a href="/login" className={styles.login}>Log in</a>
          <a href="/onboarding" className={styles.join}>Join LYBRY <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </nav>
  );
}
