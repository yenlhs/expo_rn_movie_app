import { useEffect, useState } from "react";

const useFetch = <T>(
	fetchFunction: () => Promise<T>,
	autoFetch: boolean = true
) => {
	const [data, setData] = useState<T | null>(null);
	const [error, setError] = useState<Error | null>(null);
	const [loading, setLoading] = useState<boolean>(false);

	console.log("loading", loading);
	const fetchData = async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await fetchFunction();
			setData(response);
		} catch (error) {
			setError(error instanceof Error ? error : new Error("An error occured"));
		} finally {
			setLoading(false);
		}
	};

	const reset = () => {
		setData(null);
		setError(null);
		setLoading(false);
	};

	useEffect(() => {
		if (autoFetch) {
			fetchData();
		}
	}, [autoFetch]);

	return { data, error, loading, refetch: fetchData, reset };
};

export default useFetch;
