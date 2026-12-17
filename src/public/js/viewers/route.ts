import { CanvassFormEntryWidget, MapWidget } from "web-widgets";
import { addStyleSheet } from "../utils/addStyle";

document.addEventListener("DOMContentLoaded", () => {
    addStyleSheet()

    const entry = document.createElement("div")
    entry.classList.add("card")

    const form = document.createElement("ww-canvass-entry-form") as CanvassFormEntryWidget
    form.setCanvassEntry(1, 1)

    let map = document.getElementById("map") as MapWidget
    map.width = 1000
});

