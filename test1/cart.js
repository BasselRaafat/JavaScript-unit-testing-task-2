let items = [];
const addItem = (item) => items.push(item);
const getItems = () => items;
const setItems = (newitems) => (items = newitems);

module.exports = { addItem, getItems, setItems };
