import Slideshow from "@/components/Slideshow";
import { random } from "@/lib/pictures";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer>
      <div className="footer-main">
        <p className="footer-line">Thanks for looking around.</p>
        <div className="footer-row">
          <p>Ashish Bhogan, Mumbai</p>
          <a href={site.mailto}>{site.email}</a>
        </div>
      </div>
      <div className="footer-side">
        <Slideshow pictures={random} name="the random pictures" />
      </div>
    </footer>
  );
}
