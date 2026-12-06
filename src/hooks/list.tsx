import { useState } from "react";

interface Item {
    key: number;
}

export type ListHooks = ReturnType<typeof listHooks>;

export function listHooks<T extends Item>(array: T[]) {
    const [items, setItems] = useState(array);
    const [itemKey, setItemKey] = useState(0);

    const addItem = (item: T) => {
        setItems([...items, item]);
    };

    const removeItem = (key: number) => {
        setItems(items.filter((item) => item.key !== key));
    };

    const getItemKey = () => {
        let key = itemKey;
        setItemKey(itemKey + 1);
        return key;
    };

    return {
        items,
        setItems,
        addItem,
        removeItem,
        getItemKey,
    };
}
