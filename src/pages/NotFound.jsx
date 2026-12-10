import {Link} from 'react-router-dom';import useMeta from '../components/seo';
export default function NotFound(){useMeta('Page not found – AstroPrianka','This page could not be found.');
return <div className="px-5 py-32 text-center"><h1 className="text-5xl">Page not found</h1><Link to="/" className="mt-6 inline-block text-golddeep underline">Back to home</Link></div>}
