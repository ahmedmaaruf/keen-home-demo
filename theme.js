// Runs before the first paint so the page never flashes the wrong theme. Light unless someone chose dark.
if (localStorage.getItem('keen-theme') === 'dark') document.documentElement.dataset.theme = 'dark'
