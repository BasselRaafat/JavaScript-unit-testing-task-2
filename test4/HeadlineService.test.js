jest.mock("../db");
jest.mock("../api");
const { HeadlinesService } = require("./HeadlineService");
const db = require("../db");
const api = require("../api");
beforeEach(() => {
	jest.clearAllMocks();
});
describe("testing headling serivce", () => {
	test("DB return api doesn't", async () => {
		const headlins = [
			{ id: 1, name: "headlin1" },
			{ id: 2, name: "headlin2" },
		];
		db.get.mockResolvedValue(headlins);
		const headlineService = new HeadlinesService(db, api);
		const headlineRes = await headlineService.getHeadlines();
		expect(headlineRes).toEqual(headlins);
		expect(db.get).toHaveBeenCalledTimes(1);
		expect(api.fetch).toHaveBeenCalledTimes(0);
	});
	test("DB return null and  api get called", async () => {
		const headlins = [
			{ id: 1, name: "headlin1" },
			{ id: 2, name: "headlin2" },
		];
		db.get.mockResolvedValue(null);
		api.fetch.mockResolvedValue(headlins);
		const headlineService = new HeadlinesService(db, api);
		const headlineRes = await headlineService.getHeadlines();
		expect(headlineRes).toEqual(headlins);
		expect(db.get).toHaveBeenCalledTimes(1);
		expect(api.fetch).toHaveBeenCalledTimes(1);
		expect(db.set).toHaveBeenCalledTimes(1);
	});
	test("DB return null and  api get called", async () => {
		const headlins = [
			{ id: 1, name: "headlin1" },
			{ id: 2, name: "headlin2" },
		];
		db.get.mockResolvedValue(null);
		api.fetch.mockRejectedValue(new Error("not found"));
		const headlineService = new HeadlinesService(db, api);

		await expect(headlineService.getHeadlines()).rejects.toThrow();
		expect(db.get).toHaveBeenCalledTimes(1);
		expect(api.fetch).toHaveBeenCalledTimes(1);
		expect(db.set).toHaveBeenCalledTimes(0);
	});
});
