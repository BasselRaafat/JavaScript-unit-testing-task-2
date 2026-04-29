const { getItems, addItem, setItems } = require("./cart");
beforeEach(() => {
	setItems([]);
});
describe("Testing cart", () => {
	test("add one expect one in  items", () => {
		addItem("item1");
		expect(getItems()).toHaveLength(1);
	});
	test("add two expect two", () => {
		addItem("item1");
		addItem("item2");
		expect(getItems()).toHaveLength(2);
	});
});
