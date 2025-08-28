import "./newsletter.css"

export const Newsletter = () => {
  return (
   <div className="newsletter">
  <h1 className="newsletter_title">Get Exclusive Offers & Updates</h1>
  <p className="newsletter_description">
    Subscribe to our newsletter and be the first to know about new collections, special deals, and limited-time discounts.
  </p>
  <form class="newsletter_form" action="" method="POST">
    <input
      type="email"
      name="email"
      placeholder="Enter your email"
      class="newsletter_input"
      required
    />
    <button type="submit" class="newsletter_button">Subscribe</button>
  </form>

</div>


  )
}
