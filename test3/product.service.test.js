jest.mock("../db");
const { ProductService } = require("./product.service");
const db = require("../db");

describe("Product service ", () => {
	test("get with correct id  should return a product", async () => {
		db.find.mockResolvedValue({ id: 1, name: "product1" });
		const productSerivce = new ProductService(db);
		const product = await productSerivce.getProduct(1);
		expect(product).toEqual({ id: 1, name: "product1" });
	});
	test("Usering add product funftino", async () => {
		const product = { id: 1, name: "product1" };
		db.insert.mockResolvedValue(product);
		const productSerivce = new ProductService(db);
		const productRes = await productSerivce.createProduct(product);
		expect(productRes).toEqual({ id: 1, name: "product1" });
		expect(db.insert).toHaveBeenCalledTimes(1);
	});
});
