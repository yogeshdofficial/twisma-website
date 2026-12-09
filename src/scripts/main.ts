// Progressive-enhancement layer for the static Twisma site. Each module is small and
// self-contained; heavier, rarely used ones load only when the page needs them.
import "./nav";
import "./lang";
import "./ui";
import "./reels";
import "./contact";

if (document.querySelector("[data-open-media]")) void import("./media-dialog");
if (document.querySelector("[data-story-tab], [data-story-panel]")) void import("./stories");
