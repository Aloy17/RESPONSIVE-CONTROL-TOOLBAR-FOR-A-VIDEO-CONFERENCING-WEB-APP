/**
 * components.js
 * Dynamically loads the three toolbar HTML components (left, center, right)
 * into their dedicated containers inside index.html using the Fetch API.
 *
 * Note: Because fetch() makes HTTP requests, this project must be opened through
 * a local HTTP development server rather than directly via the file:// protocol,
 * which browsers block for security (CORS) reasons.
 */

/**
 * Fetches an HTML partial from `filePath` and injects it into `containerId`.
 * Marked `async` so we can use `await` for readable, non-blocking network calls.
 * @param {string} containerId - The ID of the target container element.
 * @param {string} filePath - Relative path to the HTML component file.
 */
async function loadComponent(containerId, filePath) {
  // Locate the mount element in index.html by its unique ID
  const container = document.getElementById(containerId);

  if (!container) {
    console.error(`Container element #${containerId} was not found.`);
    return;
  }

  // try/catch handles network failures or missing files gracefully without crashing the page
  try {
    // Request the HTML partial asynchronously from the local HTTP server
    const response = await fetch(filePath);

    // fetch() only rejects on network failure, so check response.ok for HTTP 404/500 errors
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while loading ${filePath}`);
    }

    // Read the response body as a plain HTML string
    const html = await response.text();

    // Insert the fetched HTML markup inside the target container
    container.innerHTML = html;
  } catch (error) {
    console.error(`Failed to load component "${filePath}":`, error);
    container.innerHTML = `<span class="component-error">Unable to load component.</span>`;
  }
}

/**
 * Loads all three MEETBAR toolbar components concurrently.
 * Promise.all() starts all three fetch requests at the same time instead of waiting
 * for one component to finish before requesting the next, reducing total load time.
 */
async function initToolbarComponents() {
  await Promise.all([
    loadComponent("left-group-container", "components/left-group.html"),
    loadComponent("center-group-container", "components/center-group.html"),
    loadComponent("right-group-container", "components/right-group.html")
  ]);
}

// Wait until the initial HTML document is completely parsed before running initToolbarComponents
document.addEventListener("DOMContentLoaded", initToolbarComponents);
