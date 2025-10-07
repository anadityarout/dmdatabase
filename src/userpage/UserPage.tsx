// @ts-nocheck
import React from 'react';
import { useWindowHeight } from '@react-hook/window-size';
import { List } from '../form/List';
import { UserForm } from './UserForm';
import { GetAllUsers, UpdateUserRole } from '../network/User';
import { StorageKeys } from '../storage/StorageUtils';

export const UserPage = (props) => {
    const height = useWindowHeight();
    const [item, setItem] = React.useState();
    const [items, setItems] = React.useState([]);

    return (
        <div style={{ display: "flex", backgroundColor: "#455A64", height: "100%" }}>
            <List
                getValue={key => { return "" }}
                lastRefreshStorageKey={StorageKeys.lastRefreshUsers}
                setItems={setItems}
                apiPromise={GetAllUsers}
                items={items}
                height={height - props.toolbarHeight}
                onItemSelected={setItem} >
                {items.map(item => {
                    return (
                        <button
                            key={item.userId}
                            onClick={() => { setItem(item); }}
                            style={{ margin: 8 }}
                            title={`Worked on by ${item.userId}`}>{item.userId}
                        </button>
                    );
                })}
            </List>
            <UserForm
                item={item}
                changedItem={updated => {
                    const index = items.findIndex(item => item.userId === updated.userId)
                    items[index] = updated;
                    setItems([...items]);
                }} />
        </div>
    );
}

