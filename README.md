# Ionic Vue: wrong page after refresh, browser back and a link

1. `npm install && npm run dev`, then open http://localhost:5173/home
2. Click "Go to /second"
3. Refresh the page
4. Press the browser's back button: Home is shown, which is correct
5. Click "Go to /second" again

Expected: Second is shown. Actual: the URL is `/second`, but Home stays on screen.
