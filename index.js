const interval = window.setInterval(() => {
  const parent = document.getElementsByClassName('notifications-list')[0];
  let iterationMatches = 0;
  ["octicon-issue-closed", "octicon-git-merge", "octicon-git-pull-request-closed", "octicon-x", "octicon-tag", "octicon-git-pull-request-draft"].forEach(function (cl) {
    Array.from(parent.getElementsByClassName(cl)).forEach(function (el) {
      el.closest("li") && el.closest("li").getElementsByTagName("input")[0].click();
      iterationMatches++;
    });
  });
  parent.querySelectorAll('button[data-hotkey="e"]')[0].click();

  matches = iterationMatches;

  if (matches === 0) {
    console.log('No more notifications to dismiss');
    clearInterval(interval);
  }
}, 4000);
