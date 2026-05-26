import React from 'react';
import { Toast } from 'react-bootstrap';

class MyToast extends React.Component {
    render() {
        const config = this.props.children || this.props;
        const toastCss = config.type === 'success' ? 'success' : 'danger';

        return (
            <div className="toast-stack">
                <Toast className={`border-0 text-white bg-${toastCss}`} show={config.show}>
                    <Toast.Header className={`bg-${toastCss} text-white`} closeButton={false}>
                        <strong className="me-auto">Notification</strong>
                    </Toast.Header>
                    <Toast.Body>
                        {config.message}
                    </Toast.Body>
                </Toast>
            </div>
        );
    }
}

export default MyToast;
