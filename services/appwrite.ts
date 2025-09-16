import { Movie, TrendingMovie } from "@/interfaces/interfaces";
import { Client, Query, TablesDB } from "react-native-appwrite";

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const TABLE_ID = process.env.EXPO_PUBLIC_APPWRITE_TABLE_ID!;

const client = new Client()
	.setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
	.setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new TablesDB(client);

export const updateSearchCount = async (query: string, movie: Movie) => {
	//check if a record of that search has already nbeen stored
	//if a document is found increment the searchCount field
	//if no document is found create a new document in appwrite datanase

	try {
		const result = await database.listRows({
			databaseId: DATABASE_ID,
			tableId: "metrics",
			queries: [Query.equal("searchTerm", query)],
		});

		if (result.rows.length > 0) {
			const existingMovie = result.rows[0];

			await database.updateRow({
				databaseId: DATABASE_ID,
				tableId: "metrics",
				rowId: existingMovie.$id,
				data: {
					count: existingMovie.count + 1,
				},
			});
		} else {
			await database.createRow({
				databaseId: DATABASE_ID,
				tableId: "metrics",
				rowId: movie.id.toString(),
				data: {
					searchTerm: query,
					count: 1,
					poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
					title: movie.title,
					movie_id: movie.id,
				},
			});
		}
	} catch (error) {
		console.log("error>>>>>", error);
		throw error;
	}
};

export const getTrendingMovies = async (): Promise<TrendingMovie[] | null> => {
	try {
		const result = await database.listRows({
			databaseId: DATABASE_ID,
			tableId: "metrics",
			queries: [Query.orderDesc("count"), Query.limit(5)],
		});
		return result.rows as unknown as TrendingMovie[];
	} catch (error) {
		console.log("error>>>>>", error);
		throw error;
	}
};
