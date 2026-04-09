import { useEffect, useState } from "react";
import { searchProductRequest } from "../services/api_services/requests/product_request";

const UseLiveSearch = () => {
    const [query, setQuery] = useState("");
    const [debouncedQuery, setDebouncedQuery] = useState("");
    const [results, setResults] = useState([]);

    useEffect(() => {
        const handler = setTimeout(() => {
            setDebouncedQuery(query);
        }, 1000);

        return () => {
            clearTimeout(handler);
        };
    }, [query]);

    useEffect(() => {
        if (debouncedQuery) {
            const fetchResults = async () => {
                const response = await searchProductRequest({ keyword: debouncedQuery });
                setResults(response);
            };

            fetchResults();
        } else {
            setResults([]);
        }
    }, [debouncedQuery]);

    return { query, setQuery, debouncedQuery, results, setResults };
};
export default UseLiveSearch;