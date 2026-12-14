// Small History API router for client-side navigation.
export function navigate(path) {
  history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));
}

export function currentRoute() {
  return decodeURI(location.pathname).replace(/\/+$/, "") || "/";
}

export function routeToApp(render) {
  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-link]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(link.getAttribute("href"));
  });
  window.addEventListener("popstate", render);
}
