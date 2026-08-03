function Page() {
  return (
    <div>
      <window.SiteNav active="approach" dark />
      <window.ComingSoon label="Approach" />
      <window.Footer />
    </div>
  );
}

function mount() {
  if (!window.ComingSoon || !window.SiteNav || !window.Footer) { setTimeout(mount, 50); return; }
  ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
}
mount();
