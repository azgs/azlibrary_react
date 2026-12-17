import { Link } from "react-router-dom";

// The About page also serves as the site's help page and FAQ. This link sits in
// the corner of the filter panel, where people are when they get stuck, and
// says so in words: an icon alone would rely on people recognizing it. The icon
// is decorative (aria-hidden), the word "Help" is the link's name, and the
// address is the page itself, whose section list takes people to an answer.
export default function HelpLink() {
    return (
        <Link to="/about/" className="help-corner">
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm1 17h-2v-2h2v2zm2.07-7.75-.9.92A3.5 3.5 0 0 0 13 15h-2v-.5c0-1 .4-1.9 1.17-2.58l1.24-1.26A1.99 1.99 0 0 0 12 8c-1.1 0-2 .9-2 2H8a4 4 0 1 1 7.07 1.25z" />
            </svg>
            <span>Help</span>
        </Link>
    );
}
