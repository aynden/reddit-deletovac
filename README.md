# Power Delete Suite Updated

This fork updates Power Delete Suite so the bookmarklet loads this maintained copy
and the script works with current old.reddit.com modhash handling. The original
project is [j0be/PowerDeleteSuite](https://github.com/j0be/PowerDeleteSuite).

Why use the Power Delete Suite instead of the other mass reddit deletion scripts?

1. There is complete privacy built in. There are no callbacks to any personal servers, no tracking, or logging. You don't even have to enter your password. EVER. *\*ahem, shreddit\** You are completely anonymous.
2. There is NO NEED to use never ending reddit to load as many comments / submissions. This script uses the actual Reddit API endpoints to edit and delete instead of automating clicks on delete and edit buttons. *\*ahem, reddit overwrite\**
3. It's pretty damn thorough. It will first load up your comments page(s), then load your submissions page(s), then do searches with the reddit search api. With EACH of those, it sorts by new, then hot, then top, then controversial. And if we're sorting by top or controversial, it will loop through the timeframes as well (all, year, month, week, day, hour). This makes sure to grab everything it can possibly find.
4. It has FILTERS! You can make choices about what you want deleted. Filters include:
   * choosing which subreddits to perform actions on
   * filtering based on the item's score
   * filtering based on the item's date time
   * excluding gilded comments and posts
   * excluding saved comments and posts
   * excluding mod distinguished comments and posts
5. When editing comments, you choose what you want it to be edited to. I'm not going to do some self promo bullshit on your account. What you edit it to is your own business. *\*ahem, reddit overwrite\**
   * If you are both editing AND deleting, it makes sure to edit the comment or self post BEFORE deleting it.
   * Many subreddits have Automoderator configs that could be triggered when you edit, so avoid putting anything unsavory or overly paranoid in your edits
6. You can do an export of all the content you filter, whether or not you're deleting or editing!
7. It pulls the latest version from this fork on GitHub, so updates to this maintained copy are picked up by the bookmarklet.
8. The original script was built by /u/j0be, a well known reddit user with a long reddit history and moderates several large subreddits. This fork keeps that base and updates compatibility with current old.reddit.com behavior.

## Changes in this fork

* Loads `powerdeletesuite.js` and `stylesheet.json` from `aynden/reddit-deletovac` (`main`).
* **Adaptive header-driven rate limiter** (`Burst & Wait` [default] / `Balanced Steady` / `Fast Steady` / `Conservative Steady`): reads `X-Ratelimit-Remaining`, `X-Ratelimit-Used`, and `X-Ratelimit-Reset` headers on `old.reddit.com`, automatically detects `old.reddit.com`'s 100 req / 10 min window, uses ~96–98% of the available budget without wasted margin, proactively pauses before hitting zero credits, adds human-like jitter, and runs strictly serially (`concurrency = 1`) to avoid triggering suspicious-activity flags.
* **Decoupled edit & delete cooldowns**: replaces the hardcoded 5-second sleep on every request; `/api/del` runs smoothly at ~45–55 req/min (Balanced) and overlaps inside `/api/editusertext`'s cooldown window during Edit + Delete runs.
* **4× fewer listing calls & smart traversal**: fetches `limit=100` (`raw_json=1`), skips irrelevant sections (e.g. skips `submissions`/`search` when only deleting comments), deduplicates seen items per run so comments are never re-edited across sorts/timeframes, and prunes redundant subset timeframes.
* **Unattended error recovery & session safety**: detects HTTP 200 JSON `RATELIMIT` errors on edits (never silently deleting an unedited comment), auto-waits `Retry-After` / backoff timers with a live status bar and **Pause / Resume / Stop** controls, uses a background-tab-resilient Web Worker timer, and immediately stops on 401/403 after a single modhash refresh attempt.
* **Large export support**: uses `Blob` + `URL.createObjectURL` for CSV downloads so 3,000+ item exports do not hit browser data-URI limits.
* Reads the `old.reddit.com` modhash from `window.r.config.modhash` first, sends it as both `uh` and `X-Modhash`, and stops before destructive actions if no modhash is present.

## Screenshots
 
![Power Delete Suite Control Center](http://i.imgur.com/Fh5HsAD.png)
 
## Installation

Click on the name of your browser below to expand the instructions.
When you get to the step that refers to pasting code, this is the code to copy and paste:

```
javascript:(function(){window.bookmarkver='1.4';var isReddit=document.location.hostname.split('.').slice(-2).join('.')==='reddit.com';var isOverview=!!document.location.href.match(/\/overview\b/i);if(isReddit&&isOverview){var cachBustUrl='https://raw.githubusercontent.com/aynden/reddit-deletovac/main/powerdeletesuite.js?'+Date.now();fetch(cachBustUrl).then(function(response){return response.text();}).then(function(data){var script=document.createElement('script');script.id='pd-script';script.innerHTML=data;document.getElementsByTagName('head')[0].appendChild(script);}).catch(function(){alert('Error retrieving PowerDeleteSuite from GitHub');});}else if(confirm('This script can only be run from your own user profile on Reddit. Would you like to go there now?')){document.location='https://old.reddit.com/user/me/overview';}else{alert('Please go to your Reddit profile before running this script');}})();
```

<details>
<summary>Firefox</summary>

1. Open the Hamburger menu
1. Click "Bookmarks"
1. Click "Manage Bookmarks"
1. Right click on empty space
1. Click "Add Bookmark"
1. Paste the above code into the URL section
1. Click "Save"

</details>
<details>
<summary>Chromium/Chrome</summary>

1. Go to `chrome://bookmarks/`
1. Right click on empty space
1. Click "Add new bookmark"
1. Paste the above code into the URL section
1. Click "Save"

</details>
<details>
<summary>Edge</summary>

1. Press the three dots
1. Click "Favorites"
1. Click on the star with a plus icon
1. Right click the new favorite
1. Click "Edit"
1. Paste the above code into the URL section
1. Click "Save"

</details>
<details>
<summary>Brave</summary>

1. Go to `chrome://bookmarks`
1. Right click on empty space
1. Click "Add new bookmark"
1. Paste the above code into the URL section
1. Click "Save"

</details>

## Usage

1. Go to your [account overview](https://old.reddit.com/u/me/overview).
1. Click on the bookmark you made while focused on the account overview tab.
1. Adjust settings to your preferences.
 
## Bugs / Issues?
 
For original upstream discussion, see [/r/PowerDeleteSuite/](https://www.reddit.com/r/PowerDeleteSuite/).
 
