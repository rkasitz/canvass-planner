import type { NavBarWidget } from "web-widgets";


export function setNavBar(page: number) {
    const nav = document.getElementById("navbar") as NavBarWidget;
    nav.navLabel = "Primary";
    nav.brandLabel = "Canvass Planner App"
    nav.brandLogoSrc = "./logo.jpeg"
    nav.brand = "Canvass Planner";
    nav.brandHref = "/home";
    nav.links = [
        { label: "Home", href: "/", current: page == 0 },
        { label: "Canvass Viewer", href: "/canvasses", current: page == 1, },
        { label: "Canvass Planners", href: "/planners", current: page == 2, subnav: createCanvassMakerSubLinks() },
    ];
    nav.links.push()
}

function createCanvassMakerSubLinks() {
    return {
        label: "Canvass Planners",
        links: [
            { label: "EDC Canvass Planner", href: "planners/edc", current: true },
            { label: "Custom Canvass Planner", href: "planners/custom" },
            { label: "Navigation", href: "components/navigation/" },
            { label: "Content", href: "components/content/" },
            { label: "Container", href: "components/container/" },
            { label: "Overlay", href: "components/overlay/" },
            { label: "Data", href: "components/data/" },
            { label: "Form", href: "components/form/" },
            { label: "Feedback", href: "components/feedback/" },
        ],

    }
}