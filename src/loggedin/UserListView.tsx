// @ts-nocheck
import React from 'react';
import { ItemList } from "../form/ItemList";
import { UserList } from '../form/UserList';
import { GetAllUsers } from "../network/User";

export const UserListView = (props) => {
    const [items, setItems] = React.useState([]);

    const onClick = () => {
        GetAllUsers().then(items => {
            setItems(...items);
        });
    };

    return (
        <div style={{ display: "flex", backgroundColor: "#455A64", height: "100%" }}>
            <UserList
                onItemSelected={item => { console.log(JSON.stringify(item)); }}
                items={items}
                onClick={onClick}
            />
        </div>
    );
}

