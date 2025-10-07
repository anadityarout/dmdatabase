// @ts-nocheck
import React from 'react';
import { ErrorView } from '../assets/ErrorView';
import { UpdateUserRole } from '../network/User';

export function UserForm(props) {
    const [visibleItem, setVisibleItem] = React.useState(props.item)
    const [message, setMessage] = React.useState()

    const onSave = (changedItem) => {
        UpdateUserRole(changedItem.userId, !changedItem.newUser)
            .then(props.changedItem)
            .catch(error => {
                setMessage(error)
            });
    };

    React.useEffect(() => {
        setVisibleItem(props.item)
    }, [props.item]);

    if (props.item == null) {
        return null;
    }

    const onAccess = (e) => {
        setVisibleItem({
            ...visibleItem,
            newUser: !e.currentTarget.checked
        })
    };

    const onAdmin = (e) => {
        setVisibleItem({
            ...visibleItem,
            isAdmin: e.currentTarget.checked
        })
    };

    return (
        <div style={{ margin: 8 }}>
            <text style={{ margin: 48, fontSize: 48 }}>{props.item.userId}</text>
            <div style={{ marginTop: 16 }}>
                <input checked={visibleItem?.newUser === false} onChange={onAccess} style={{ width: "20px", height: "20px", marginRight: 16 }} type="checkbox" id="scales" name="scales" />
                <label style={{ fontSize: "24px" }}>Enable access</label>
            </div>
            <div style={{ marginTop: 16 }}>
                <input checked={visibleItem?.isAdmin === true} onChange={onAdmin} style={{ width: "20px", height: "20px", marginRight: 16 }} type="checkbox" id="scales" name="scales" />
                <label style={{ fontSize: "24px" }}>Admin Access</label>
            </div>
            <button onClick={() => { onSave(visibleItem); }} style={{ marginTop: 48, height: 100, width: 200, fontSize: 48 }} disabled={ JSON.stringify(visibleItem) === JSON.stringify(props.item)}>Save</button>
            <ErrorView message={message} />
        </div>
    );
}
