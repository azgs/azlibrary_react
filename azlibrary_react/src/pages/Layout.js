import { Outlet, Link, useLocation } from "react-router-dom";
import logo from '../assets/images/azgs.png';
import logo2 from '../assets/images/AZGS_Logo_-Mine-100x100.png'

const debug = (!process.env.NODE_ENV || process.env.NODE_ENV === 'development');

const Layout = () => {

    const location = useLocation();

    // Current route
    const pathname = location.pathname;

    // The search changes announced on both sites. Written once and used in
    // both boxes below: the two sites run the same form, so two hand-kept
    // copies of this list would only drift apart.
    const searchChanges = <>
        <li>The search bar now searches titles, keywords, authors and abstracts together, and ranks results by how closely they match. It used to search titles only.</li>
        <li>A new switch, <i>Include document text in this search</i>, extends the search into the documents themselves. It is off by default, and many older documents are scanned images whose text cannot be searched.</li>
        <li>The <i>Full-Text Search</i> box is gone, since the switch covers it, and the <i>Title</i> field has moved into the expanded filter options.</li>
        <li>Pressing <b>Enter</b> in any search field now runs the search.</li>
        <li><i>About</i> is now <i>About &amp; Help</i>, with a list of sections, collection cards and collapsible answers. A <i>Help</i> link in the corner of the search form takes you there.</li>
        <li>The new <i>About &amp; Help</i> page and <i>Help</i> link are designed to work from the keyboard and with screen readers, and do not rely on color alone to show information.</li>
    </>;

    // Only the library site has collection groups to explain.
    const libraryChanges = <>
        <li>Small collection groups have been merged, for example Contributed Maps and Miscellaneous Maps now sit under <i>Arizona Geological Survey - Contributed Reports</i>, and empty groups no longer appear in the <i>Collection</i> menu.</li>
    </>;

    return (
        <>
            <header className="bg-red arizona-header" id="header_arizona">
                <div className="container">
                    <div className="row">
                        <a className="arizona-logo" href="http://www.arizona.edu" title="The University of Arizona">
                            <img className="arizona-line-logo" alt="The University of Arizona Wordmark Line Logo White" src="https://cdn.digital.arizona.edu/logos/v1.0.0/ua_wordmark_line_logo_white_rgb.min.svg" />
                        </a>
                    </div>
                </div>
            </header>

            <div className="container">

                <nav className="navbar navbar-expand-lg navbar-light mb-4">
                    <a className="navbar-brand" href="https://azgs.arizona.edu/"><img src={logo} alt="AZGS logo" className="img-fluid" /></a>
                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="icon material-icons-sharp"> menu </span>
                    </button>

                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav ml-auto">
                            <li className={pathname === "/" ? "nav-item active" : "nav-item"}>
                                <Link className="nav-link" to="/">Home</Link>
                            </li>

                            <li className={["/about", "/about/"].includes(pathname) ? "nav-item active" : "nav-item"}>
                                <Link className="nav-link" to="/about/">About &amp; Help</Link>
                            </li>

                            <li className={pathname === "/contact" ? "nav-item active" : "nav-item"}>
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>

                            {debug && <>
                                <li className="nav-item">
                                    <a className="nav-link" href="https://dev.data.azgs.arizona.edu/api/v1/metadata?help=html" target="_blank" rel="noopener noreferrer">API</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="https://xdd.wisc.edu/adept/" target="_blank" rel="noopener noreferrer">Adept</a>
                                </li>
                                <li className="nav-item">
                                    <a className="nav-link" href="https://digital.arizona.edu/arizona-bootstrap/docs/2.0/getting-started/introduction/" target="_blank" rel="noopener noreferrer">AZBootstrap</a>
                                </li>
                            </>}

                        </ul>
                    </div>
                </nav>

                {"azlibrary" === process.env.REACT_APP_SITE &&
                <div className="alert alert-annc alert-dismissible fade show text-left  rounded py-4" role="alert" style={{ "background-color": "#ffe5d0" }}>
                    <b>Recent Changes</b>
                    <ul>
                        {searchChanges}
                        {libraryChanges}
                    </ul>
                    <button type="button" className="close" data-dismiss="alert" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                }

                {"ADMM" === process.env.REACT_APP_SITE &&
                <div className="alert alert-annc alert-dismissible fade show text-left  rounded py-4" role="alert"  style={{ "background-color": "#d0eaff" }}>
                    <p>The AZGS Mining Info website is the replacement for the AZGS Mining Document Repository formerly found at https://minedata.azgs.arizona.edu.  This site is still under development. Please contact <a className="alert-link" href="mailto:azgs-info@arizona.edu">azgs-info@arizona.edu</a> for additional information and support.</p>
                    <p>The old site consisted of data originally compiled by the now-defunct Arizona Dept. of Mines & Mineral Resources. This new site, however, will periodically be updated with new mining-related data gathered by the <a href="https://azgs.arizona.edu/about/staff">AZGS Mineral Resources and Bedrock Geology Group</a>.</p>
                    <p></p>
                    <b>Recent Changes</b>
                    <ul>
                        {searchChanges}
                    </ul>
                    <button type="button" className="close" data-dismiss="alert" aria-label="Close">
                        <span aria-hidden="true">&times;</span>
                    </button>
                </div>
                }

            </div>

            <div className='fullpage'>
                <Outlet />
            </div>

            <footer className="footer bg-warm-gray text-center mt-4">
                <div className="container py-4">
                    <div className="row">
                        <div className="col-12">
                            <p>520.621.2352 | 1955 East 6th Street, P.O. Box 210184, Tucson, AZ 85721</p>
                            <p><a href="https://www.arizona.edu/information-security-privacy" target="_blank" rel="noopener noreferrer">University Information Security and Privacy</a></p>
                            <p className='small'>The maps, reports, and other information and content on this website are provided as a public service for informational purposes only.  Accuracy is not guaranteed, and the information contained or linked on this website should not be relied on except as general information.  The University makes no warranties or representations of any kind, and specifically disclaims all warranties including the warranty of merchantability and fitness for a particular purpose.  Users are responsible for verification of all facts and information to their own satisfaction.</p>
                            <hr />
                            <p>&copy; 2022 The Arizona Board of Regents on behalf of <a href="https://www.arizona.edu" target="_blank" rel="noopener noreferrer" >The University of Arizona</a>.</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Layout