export default function About(){
  return (
    <main className="container">
      <h1>About</h1>
      <p className="muted">TribalCrafts is a demo frontend app showcasing role-based views: Customer, Artisan, Admin, and Cultural Consultant. No backend is used; all data persists in Local Storage and mock JSON.</p>
      <ul>
        <li>Accessibility: alt text for images, ARIA labels on interactive components, good color contrast.</li>
        <li>Responsive: grid-based layout adapts to mobile/desktop.</li>
        <li>State: React Context for auth, data, and cart.</li>
      </ul>
    </main>
  )
}
