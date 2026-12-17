import { Link } from "react-router-dom";

// The About page also serves as the site's help page and FAQ. The ribbon item
// says so ("About & Help"); this strip says it again where people are when
// they get stuck, and links straight to the three answers they most often
// need. Keep the ids in step with the sections in pages/About.js.
export default function HelpStrip() {
    return (
        <nav aria-label="Help" className="help-strip text-center mb-4">
            <span className="mr-2">Need help?</span>
            <ul className="list-inline d-inline mb-0">
                <li className="list-inline-item"><Link to="/about/#find">{"Can't find something?"}</Link></li>
                <li className="list-inline-item"><Link to="/about/#download">Download taking a long time?</Link></li>
                <li className="list-inline-item"><Link to="/about/#permalink">What is a permalink?</Link></li>
                <li className="list-inline-item"><Link to="/about/">All About &amp; Help</Link></li>
            </ul>
        </nav>
    );
}
