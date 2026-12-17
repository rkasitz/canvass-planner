import { MapWidget, NavBarWidget } from "web-widgets";
import { setNavBar } from './utils/nav';
import { addStyleSheet } from "./utils/addStyle";

document.addEventListener("DOMContentLoaded", () => {
    addStyleSheet()
    setNavBar(0)
    console.log("loaded")

    let map = document.getElementById("map") as MapWidget
    map.width = 1000
});

