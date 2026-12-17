import { useState, useEffect, useContext } from "react";
import Search from '../components/container/Search'
import Breadcrumb from "../components/presentation/Breadcrumb";
import SearchResults from "../components/presentation/SearchResults"
import HelpStrip from "../components/presentation/HelpStrip"
import Paging from '../components/container/Paging'
import azgsApi from "../components/container/AzgsApi";
import SearchMap from "../components/container/SearchMap"
import { FormContext } from "../App";
import { useSearchParams } from 'react-router-dom'

// URL query keys that may prefill the search form. Keys not in this set
// are dropped (with console.warn) so tracking params like _gl, _gcl_au,
// utm_*, fbclid, etc. don't leak into GET /metadata as 400-causing junk.
// Source of truth: input `name` attributes in components/container/Search.js,
// plus `text`.
//
// `text` has no field in the form - full-text search over document contents is
// an advanced, API-only capability - but it IS a valid filter, so a
// hand-constructed or shared ?text= URL still runs that search. Note that it
// then persists invisibly: the form cannot show or clear it, so it stays
// applied across subsequent Apply filters until Clear filters reloads the page
// without a query string.
const ALLOWED_URL_PARAMS = new Set([
	"q",
	"q_mode",
	"title",
	"collection_group",
	"mine_collection",
	"mine_resource_id",
	"text",
	"year",
	"author",
	"keyword",
	"series",
	"file_type",
	"latest",
	"collection_id",
]);

export default function Home() {

  // Base api url
  const metadataUrl = azgsApi.getUri() + '/metadata';

  // API request-url with query parameters
  const [searchUrl, setSearchUrl] = useState(null); // Change from metadataUrl to null

  const [rrSearchParams, setrrSearchParams] = useSearchParams();
 
  const { apiSearchParams,  setApiSearchParams } = useContext(FormContext);

   // Leaflet map extent
  const [geom, setGeom] = useState();

  // Api response
  const [results, setResults] = useState([]);
  const [apiError, setApiError] = useState();
  const [boundingBoxes, setBoundingBoxes] = useState();
  const [links, setLinks] = useState();
  const [highlightBox, setHighlightBox] = useState();
  const [offset, setOffset] = useState(0);

  // Load all collections first time
  useEffect(() => {	
    const initialParams = { ...apiSearchParams };
    
	/*
    if (rrSearchParams.get("author")) {
      console.log("Setting author from rrSearchParams: " + rrSearchParams.get("author"))
      initialParams.author = rrSearchParams.get("author");
      setApiSearchParams(initialParams);
    }
	console.log("rrSearchParams = ")
	console.log(rrSearchParams)
	*/  
	
	console.log("Processing URL search params...")
	// Override initialParams with any URL search params
	rrSearchParams.forEach((value, key) => {
		console.log("Found rrSearchParam: " + key + " = " + rrSearchParams.get(key))
		//const value = rrSearchParams.get(key);
		console.log("value = " + value)
		if (!ALLOWED_URL_PARAMS.has(key)) {
			console.warn(`Dropped unexpected URL param: ${key}=${value}`);
			return;
		}
		if (value) {
			initialParams[key] = value;
		}
	})
	setApiSearchParams(initialParams);

	console.log("Initial search params: " + JSON.stringify(initialParams))
        
    // Build and submit with the updated params
    buildAndSubmitQuery(initialParams);
  }, []);

  const buildAndSubmitQuery = (params) => {
    let url = metadataUrl;
    let urlParams = new URLSearchParams();

    if ("ADMM" === process.env.REACT_APP_SITE) {
      urlParams.set("collection_group", "ADMM")
    } else {
      urlParams.set("collection_group", "!ADMM")
    }

    // q_mode only modifies q, and the API rejects it without one (400 "q_mode
    // requires q"). Drop it when the search box is blank, so the switch left
    // on while searching by other filters alone does not fail the request.
    const hasQ = Boolean(params.q && filterInput(params.q));

    Object.keys(params).forEach(key => {
      const value = params[key];
      if ("q_mode" === key && !hasQ) {
        return;
      }
      if (value) {
        urlParams.append(key, filterInput(value));
      }
    })

    if (geom) {
      urlParams.append('geom', geom);
      urlParams.append('geom_method', 'contains');
    }

    if (Array.from(urlParams).length > 0) {
      url += '?' + urlParams.toString();
    }

    console.log("url = " + url)
    setSearchUrl(url);
  };

  const onFormSubmit = async () => {
    console.log("form submit")
    setOffset(0)
    buildAndSubmitQuery(apiSearchParams);
  };

  // Fire API call whenever searchUrl updates
  useEffect(() => {
    
    if (!searchUrl) return; // Add this check

    let lastRequest = true;

    // Get results
    const fetchResults = async () => {
      try {
        const res = await azgsApi.get(searchUrl);
        if (lastRequest) {
          setResults(res.data);
          setApiError();
        }
      } catch (error) {
        if (lastRequest) {
          setResults([]);
          setApiError(error.toString());
        }
      }
    };

    fetchResults();

    // Set lastRequest to false if subsequent request has been made
    return () => {
      lastRequest = false;
    };
  }, [searchUrl]);

  // Grab bounding boxes and links from results
  useEffect(() => {
	
	setLinks(results?.links);

	const boxes = results?.data?.map(item => ({ id: item.collection_id, title: item.metadata.title, bbox: item.metadata.bounding_box }));
	setBoundingBoxes(boxes);

	// Clear highlight
	setHighlightBox();

  }, [results]);

  function filterInput(input) {

	// Trim, and collapse any internal whitespace to single spaces so that a
	// pasted multi-line term does not have its words run together below.
	var str = input.toString().trim().replace(/\s+/g, ' ');

	// Keep letters and numbers in ANY script, not just ASCII, plus the
	// punctuation that occurs in real search terms.
	//
	// The previous expression allowed only [a-zA-Z0-9] and so silently
	// destroyed terms this library is full of: "O'Brien" was searched as
	// "OBrien" and "Cañon del Oro" as "Caon del Oro", both guaranteed to
	// miss, with nothing shown to the user to explain why.
	//
	// This is not a security control and should not be read as one. The API is
	// public, so anything stripped here can still be sent directly; escaping
	// belongs server-side, where the text parameters already do it. What this
	// does is keep obviously-not-a-search-term characters out of the query
	// string. The double quote is deliberately allowed: it is what makes
	// phrase searching reachable from the form.
	str = str.replace(/[^\p{L}\p{N} '’½.\-;"=–,:]/gu, '');

	return str;
  }

  // Update searchUrl when offset changes
	useEffect(() => {
		if (!searchUrl) return; // Ensure searchUrl is defined
		const url = new URL(searchUrl);
		if ("ADMM" === process.env.REACT_APP_SITE) {
			url.searchParams.set("collection_group", "ADMM")
		} else {
			if (!url.searchParams.has("collection_group", "!ADMM")) {
				url.searchParams.append("collection_group", "!ADMM")
			}
		}
		url.searchParams.set("offset", offset)
		console.log("useEffect offset, url = " + url.href)
		setSearchUrl(url.href);
	}, [offset]);

  return (

	<div className="container">

	  <Breadcrumb />

	  <div className="row">

		{/* Search */}
		<div className="col-12">
		  <Search resultCount={results ? results.collectionCount : 0} searchUrl={searchUrl} searchParams={apiSearchParams} setSearchParams={setApiSearchParams} onFormSubmit={onFormSubmit} />
		  <HelpStrip />
		</div>

		{/* API Error */}
		<div className="col-12">
		  {apiError && <div className="alert alert-danger text-center font-weight-bold" role="alert">
			{/* {apiError} */}
			Something went wrong! Please contact azgs-info@arizona.edu for support.
		  </div>}
		</div>

		{/* 0 Results */}
		<div className="col-12" >
		  {results.data?.length === 0 && <div className="alert alert-dark text-center font-weight-bold" role="alert" style={{marginTop: "1em"}}>
			0 Results
		  </div>}
		</div>

		{/* Nothing matched the catalogue, but documents did. Without this the
		    reader sees a count and a list of titles with no apparent bearing
		    on what they typed, because the words are on pages they cannot see
		    from here. metadataMatchCount is absent unless q was supplied. */}
		<div className="col-12">
		  {results.metadataMatchCount === 0 && Number(results.collectionCount) > 0 &&
		  <div className="alert alert-light text-center" role="alert" style={{marginTop: "1em"}}>
			No collection records matched. All {results.collectionCount} results were found inside documents.
		  </div>}
		</div>

		{/* Top Paging */}
		<div className="col-12">
		  {links && results.data?.length !== 0 && <Paging links={links} searchParams={apiSearchParams} setSearchParams={setApiSearchParams} offset={offset} setOffset={setOffset} />}
		</div>


		{/* Results map */}
        {"ADMM" !== process.env.REACT_APP_SITE &&
		<div className="col-sm-6 mb-2">
		  <SearchMap boundingBoxes={boundingBoxes} highlightBox={highlightBox} setGeom={setGeom} setSearchParams={setApiSearchParams} />
		</div>
		}

		{/* Results list */}
		<div className={"ADMM" === process.env.REACT_APP_SITE ? "col-sm" : "col-sm-6"}>
		  <SearchResults results={results} setHighlightBox={setHighlightBox} />
		</div>

		{/* Bottom Paging */}
		<div className="col-12">
		  {links && results.data?.length !== 0 && <Paging links={links} searchParams={apiSearchParams} setSearchParams={setApiSearchParams} offset={offset} setOffset={setOffset} />}
		</div>

	  </div>

	</div>
  )
}