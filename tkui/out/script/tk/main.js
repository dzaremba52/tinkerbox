function closeSide() {
    const sb = document.getElementById("sidebar");
    if (sb)
        sb.style.width = "0px";
    const ra = document.getElementById("right-arrow");
    if (ra)
        ra.style.display = "none";
    const la = document.getElementById("left-arrow");
    if (la)
        la.style.display = "block";
}
function openSide() {
    const sb = document.getElementById("sidebar");
    if (sb)
        sb.style.width = "160px";
    const ra = document.getElementById("right-arrow");
    if (ra)
        ra.style.display = "block";
    const la = document.getElementById("left-arrow");
    if (la)
        la.style.display = "none";
}
//# sourceMappingURL=main.js.map