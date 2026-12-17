import style from "web-widgets/style.css?url";

export function addStyleSheet () {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = style;
    document.head.appendChild(css);
}