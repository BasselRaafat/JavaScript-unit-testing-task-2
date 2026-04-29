jest.mock("./pricing");
const { calculatePrice } = require("./order");
const { getDiscount } = require("./pricing");
describe("testing order", () => {
	test("check when discount reduce the price corectly", () => {
		getDiscount.mockReturnValue(0.5);
		expect(calculatePrice(100)).toBe(50);
		expect(getDiscount).toHaveBeenCalledTimes(1);
	});
});
