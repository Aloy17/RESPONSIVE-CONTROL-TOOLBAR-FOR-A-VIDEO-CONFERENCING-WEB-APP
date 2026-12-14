/**
 * components.js
 * Dynamically loads the three toolbar HTML components (left, center, right)
 * into their dedicated containers inside index.html using the Fetch API.
 */

/**
 * Fetches an HTML partial from the given path and injects it into a container element.
 * @param {string} containerId - The ID of the target container element.
 * @param {string} filePath - Relative path to the HTML component file.
 */
async function loadComponent(containerId, filePath) {
  const container = document.getElementById(containerId);

  if (!container) {
    console.error(`Container element #${containerId} was not found.`);
    return;
  }

  try {
    const response = await fetch(filePath);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status} while loading ${filePath}`);
    }

    const html = await response.text();
    container.innerHTML = html;
  } catch (error) {
    console.error(`Failed to load component "${filePath}":`, error);
    container.innerHTML = `<span class="component-error">Unable to load component.</span>`;
  }
}

/**
 * Loads all three MEETBAR toolbar components once the DOM is ready.
 */
async function initToolbarComponents() {
  await Promise.all([
    loadComponent("left-group-container", "components/left-group.html"),
    loadComponent("center-group-container", "components/center-group.html"),
    loadComponent("right-group-container", "components/right-group.html")
  ]);
}

document.addEventListener("DOMContentLoaded", initToolbarComponents);
