import { Link } from "react-router-dom";
import Breadcrumb from "../components/presentation/Breadcrumb";

// The API base already carries the right host for whichever environment this
// build is serving, so the links below work on dev and in production without
// a hostname written into the page.
const apiBase = process.env.REACT_APP_AZLIB_API_URL;

const isMining = "ADMM" === process.env.REACT_APP_SITE;

const siteName = isMining ? "AZGS Mining Info" : "the Arizona Geological Survey Library";

// Only the holdings answer differs between the two builds. Everything below
// it is true of both sites and is written once; see Layout.js, where a
// hand-kept second copy of the recent-changes list had to be collapsed for
// the same reason.
const Holdings = () => isMining ?
    <>
        <p>
            AZGS Mining Info publishes mining-related material for Arizona. It replaces the
            AZGS Mining Document Repository formerly found at minedata.azgs.arizona.edu.
        </p>
        <p>
            The bulk of the collection was originally compiled by the now-defunct Arizona
            Department of Mines and Mineral Resources. It is no longer a closed historical
            set: the <a href="https://azgs.arizona.edu/about/staff" target="_blank" rel="noopener noreferrer">AZGS
            Mineral Resources and Bedrock Geology Group</a> adds new material to it.
        </p>
    </> :
    <>
        <p>
            The AZGS Library publishes the materials of the Arizona Geological Survey —
            reports, maps, data sets and the documents that accompany them. It replaces the
            AZGS Document Repository.
        </p>
        <p>
            AZGS publications can also be found in the <a href="https://repository.arizona.edu/handle/10150/628301" target="_blank" rel="noopener noreferrer">University
            of Arizona Campus Repository</a>, which is a separate service holding much of the
            same material.
        </p>
    </>;

// What the site holds, written by hand from the reviewed About page draft.
//
// KEEP THIS LIST HONEST. It mirrors the collection groups in the database that
// have public collections, and it is edited by hand, so it goes stale whenever
// groups are added, merged or emptied (it has now gone stale twice: the draft
// predated the 2026 consolidation of groups, and the consolidation was then
// extended). When a group changes, change this list in the same release.
//
//  - ADMM, the mining collection, is described in its own section below rather
//    than listed here.
//  - Groups with no public collections (AZMR, APIX) are left out, as they are
//    from the Collection dropdown.
//  - Retired groups (for example AGCM, PPPP, BMIC, PEGC, AGS9) have no entry of
//    their own; where an entry says what it also holds, that is the old name.
//  - series and status are shown only where a value exists.
const collections = [
    {
        name: "Arizona Geological Survey Open-File Reports",
        series: "OFR",
        status: "ACTIVE",
        description: "A publication series used to fast-track release of new information. Open-file reports have undergone some internal peer-review and quality control but may still be considered preliminary or drafts.",
    },
    {
        name: "Arizona Geological Survey Bulletins",
        series: "Bulletin or B-",
        status: "ACTIVE",
        description: "A publication series for official reports. Bulletins have undergone rigorous internal and external peer review and reflect the official position of the Arizona Geological Survey at the time of publication.",
    },
    {
        name: "Arizona Geological Survey Digital Geologic Maps",
        series: "DGM-",
        status: "ACTIVE",
        description: "The principal publication series for geologic maps (bedrock and/or surficial) produced by the Arizona Geological Survey. These maps are frequently accompanied by a text report and GIS data, but this is not always the case for older publications in the series.",
    },
    {
        name: "Arizona Geological Survey Digital Maps",
        series: "DM- or Map-",
        status: "ACTIVE",
        description: "The principal publication series for non-geologic maps produced by the Arizona Geological Survey. Prominent examples include maps of fissures, debris flows, and mining operations. Also holds the former Map Series (AGMS), the discontinued predecessor of this series.",
    },
    {
        name: "Arizona Geological Survey Contributed Reports",
        series: "CR-, CM-, or MM-",
        status: "ACTIVE",
        description: "A publications series for text reports about Arizona geology submitted to the Arizona Geological Survey by independent researchers. These publications do not necessarily reflect the official stance or scientific conclusions of the Arizona Geological Survey. Also holds the similarly themed, but now discontinued, Contributed Maps and Miscellaneous Maps series.",
    },
    {
        name: "Arizona Geological Survey Special Papers",
        series: "SP-",
        status: "ACTIVE",
        description: "A publication series for official reports. Bulletins have undergone rigorous internal and external peer review and reflect the official position of the Arizona Geological Survey at the time of publication.",
    },
    {
        name: "Arizona Geological Survey Digital Information",
        series: "DI-",
        status: "ACTIVE",
        description: "This was originally a series for the stand-alone publication of GIS data for geologic maps. GIS files now tend to be published together with their associated map plates and reports in their relevant series – e.g., Digital Geologic Maps or Contributed Maps. However, the Digital Information series has remained as an outlet for other types of large data releases, such as relational databases.",
    },
    {
        name: "Arizona Geological Survey News",
        status: "ACTIVE",
        description: "Newsletters and magazines of the Arizona Geological Survey.",
    },
    {
        name: "Arizona Geological Survey Outreach Publications",
        status: "ACTIVE",
        description: "Conference posters and non-technical publications for public education about Arizona geology and natural resources. A prominent example of outreach publications in this collection group is the award-winning Down-To-Earth Series of non-technical geology booklets.",
    },
    {
        name: "Oil & Gas Publications",
        status: "LEGACY",
        description: "A broad variety of reports and maps related to oil and gas resources in Arizona.",
    },
    {
        name: "U.S. Bureau of Mines",
        status: "LEGACY",
        description: "Select Arizona-based U.S. Bureau of Mines documents. Holds the Information Circulars (I.C.; formerly BMIC) and the Reports of Investigations (R.I.; formerly BMRI).",
    },
    {
        name: "State Survey Geothermal Data",
        series: "USGIN",
        status: "LEGACY",
        description: "Miscellaneous materials submitted by non-Arizona geological surveys to the now-defunct U.S. Geoscience Information Network (USGIN).",
    },
];

// A detail with no value is not shown at all: no label, blank or placeholder.
const Collection = ({ name, series, status, description }) =>
    <div className="mt-3">
        <h3 className="h5">{name}</h3>
        <ul className="list-unstyled">
            {series && <li><b>Series:</b> {series}</li>}
            {status && <li><b>Status:</b> {status}</li>}
            <li><b>Description:</b> {description}</li>
        </ul>
    </div>;

const About = () => {
    return <div className="container">
        <Breadcrumb page="About" />

        <h1>About {siteName}</h1>

        <h2 className="h4 mt-4">What is this site?</h2>
        <Holdings />

        <h2 className="h4 mt-4">Who runs it?</h2>
        <p>
            The <a href="https://azgs.arizona.edu/" target="_blank" rel="noopener noreferrer">Arizona
            Geological Survey</a>, part of the University of Arizona. AZGS is the state's
            geological survey, and this site is how it publishes its material.
        </p>

        <h2 className="h4 mt-4">What is contained in the different collections?</h2>
        {collections.map(c => <Collection key={c.name} {...c} />)}

        <h2 className="h4 mt-4">What is the difference between the content available
        at library.azgs.arizona.edu and mininginfo.azgs.arizona.edu?</h2>
        <p>
            In January 2011, the Arizona Department of Mines and Mineral Resources (ADMMR)
            was closed due to a lack of operating funds. Subsequently, Governor Jan Brewer
            signed into law a consolidation of ADMMR with the Arizona Geological Survey. As
            part of this merger, AZGS took custody of all ADMMR files and assets.
        </p>
        <p>
            Shortly after this merger, AZGS began a multi-year effort to scan the majority of
            the inherited ADMMR files (20,633) and publish them online. The ADMMR files are
            available at <a href="https://mininginfo.azgs.arizona.edu" target="_blank" rel="noopener noreferrer">https://mininginfo.azgs.arizona.edu</a> while
            normal Arizona Geological Survey publications are available
            at <a href="https://library.azgs.arizona.edu" target="_blank" rel="noopener noreferrer">https://library.azgs.arizona.edu</a>.
        </p>

        <h2 className="h4 mt-4">May I reuse what I download?</h2>
        <p>
            Yes. Everything here is published under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Creative
            Commons Attribution-ShareAlike 4.0 license</a> (CC BY-SA 4.0). You may copy,
            redistribute, adapt and build on it, including commercially, provided you give
            credit and release what you build under the same terms.
        </p>
        <p>
            Copyright is held by the Arizona Board of Regents on behalf of the University of
            Arizona. Note the disclaimer at the foot of every page: this material is provided
            for informational purposes and accuracy is not guaranteed.
        </p>

        <h2 className="h4 mt-4">Do I need an account?</h2>
        <p>
            No. There is no login, no registration and no API key. Every collection on this
            site is public and can be downloaded by anyone.
        </p>

        <h2 className="h4 mt-4">Can I get at this from a script?</h2>
        <p>
            Yes — this site is a front end for a public HTTP API, and anything you can do
            here you can do from a program. It is versioned, open to requests from any
            origin, and needs no credentials.
        </p>
        <p>
            The best place to start is the <a href={`${apiBase}/docs`} target="_blank" rel="noopener noreferrer">interactive
            API documentation</a>, which lists every route with its parameters and response
            fields, and lets you issue a request from the page. It is generated from the
            definitions as they are now, so it cannot fall out of step with the API.
        </p>
        <p>
            Each route also documents itself. For the collection metadata route:
        </p>
        <ul>
            <li>
                <a href={`${apiBase}/metadata?limit=1`} target="_blank" rel="noopener noreferrer">
                    <code>{apiBase}/metadata</code>
                </a> — the collections themselves
            </li>
            <li>
                <a href={`${apiBase}/metadata?help=json`} target="_blank" rel="noopener noreferrer">
                    <code>?help=json</code>
                </a> — its OpenAPI definition, for a program to read
            </li>
            <li>
                <a href={`${apiBase}/metadata?help=swagger`} target="_blank" rel="noopener noreferrer">
                    <code>?help=swagger</code>
                </a> — that one route in the documentation browser
            </li>
        </ul>
        <p>
            Responses come back as JSON by default. Add <code>format=csv</code> or
            <code> format=geojson</code> for the others, and
            <code> format=ReSciColl</code> for the CSV variant that service expects.
        </p>

        <h2 className="h4 mt-4">Why can't I find something?</h2>
        <p>
            By default, the search box ranks results by matching your query against catalog
            metadata (title, authors, keywords, series, and abstract).
        </p>
        <p>
            You can also select <i>Include document text in this search</i> to search inside
            the files themselves. This option is off by default because many older
            publications and image-heavy items (like geologic maps) lack machine-readable
            text, though it can still help if a standard search misses what you're looking for.
        </p>
        <p>
            If you cannot find a mining related document on the general document repository,
            please try our <a href="https://mininginfo.azgs.arizona.edu" target="_blank" rel="noopener noreferrer">Mining
            Info site</a> as well before reporting it missing.
        </p>
        <p>
            If you believe something is missing altogether, please tell us — see below.
        </p>

        <h2 className="h4 mt-4">Why is my download taking so long?</h2>
        <p>
            Some of the files housed in these records are very large (generally either very
            detailed PDFs or spatial data files). Sometimes these large files take a long
            time to download and/or time out during a download due to other traffic on our
            server, in which case you can try waiting a while and trying again. You can also
            try clicking the “Download All Files” button, which will download a zipped folder
            and may be more effective than trying to download a single large file from those
            listed individually. Finally, you can try clicking on the Permalink (starts
            with “https://hdl.handle.net/” and followed by numbers), which will take you to an
            identical entry on the University of Arizona's library page. If, for whatever
            reason, downloads are not working well on our site, they will likely still work
            there.
        </p>

        <h2 className="h4 mt-4">What is that “permalink”?</h2>
        <p>
            We upload all our repository entries to both our own, internal AZGS system (the
            repository) and to the University of Arizona library, because we are a
            non-academic department within the University of Arizona. In the UA system, our
            entries are stored with “permalinks”, which is a URL designed to remain
            unchanged over time and point directly to a specific webpage, post, or digital
            resource, reducing broken links and session-based errors. All information should
            be identical between the two sites.
        </p>

        <h2 className="h4 mt-4">How do I report a problem or ask a question?</h2>
        <p>
            Email <a href="mailto:azgs-info@arizona.edu">azgs-info@arizona.edu</a>, or see
            the <Link to="/contact/">contact page</Link> for post and telephone.
        </p>
        <p>
            Faults in the site itself can be raised directly
            at <a href="https://github.com/azgs/azlibrary_react/issues" target="_blank" rel="noopener noreferrer">the
            issue tracker</a>.
        </p>

        <h2 className="h4 mt-4">Where is the source code?</h2>
        <p>
            The web application behind this site is open source,
            at <a href="https://github.com/azgs/azlibrary_react" target="_blank" rel="noopener noreferrer">azgs/azlibrary_react</a>.
        </p>
    </div>;
};

export default About;
