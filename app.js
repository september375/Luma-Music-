const menu = document.querySelector(".mobile"),
  nav = document.querySelector("nav"),
  dialog = document.querySelector("dialog");
function toggle(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
document.addEventListener("click", (e) => {
  toggle(menu.contains(e.target) && !nav.classList.contains("open"));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") toggle(false);
});
for (const name of ["desktop", "android"]) {
  const frame = document.querySelector("." + name);
  function show() {
    const picture = dialog.querySelector("img");
    picture.src = frame.firstElementChild.src;
    picture.alt = frame.firstElementChild.alt;
    dialog.querySelector("strong").textContent =
      name === "desktop" ? "Desktop · Home" : "Android · Now Playing";
    dialog.showModal();
  }
  frame.onclick = show;
  document.querySelector('[data-screen="' + name + '"]').onclick = show;
}
dialog.querySelector("button").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) dialog.close();
};

// The hero offers a one-click download when the platform is known.
// The navigation always provides access to the complete platform list.
const platform = navigator.userAgentData?.platform || navigator.userAgent;
const android = /Android/i.test(platform);
const target = android ? "apk" : /Win(dows|32|64)/i.test(platform) ? "win" : null;
if (target) {
  const quick = document.getElementById("quick");
  quick.href = document.getElementById(target).getAttribute("href");
  quick.setAttribute("download", "");
  quick.querySelector("span").textContent = android ? "ARMv7 debug APK" : "Get Windows x64";
  const other = document.createElement("a");
  other.className = "others";
  other.href = "#get";
  other.textContent = "All downloads";
  quick.parentElement.after(other);
}
