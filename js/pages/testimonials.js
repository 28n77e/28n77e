function Page() {
  return (
    <div>
      <window.SiteNav active="testimonials" />
      <window.Testimonials />
      <window.Footer />
    </div>
  );
}

function mount() {
  if (!window.Testimonials || !window.SiteNav || !window.Footer) { setTimeout(mount, 50); return; }
  ReactDOM.createRoot(document.getElementById('root')).render(<Page />);
}
mount();
