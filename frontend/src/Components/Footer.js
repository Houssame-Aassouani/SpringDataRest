import React from 'react';

class Footer extends React.Component {
    render() {
        const fullYear = new Date().getFullYear();

        return (
            <footer className="app-footer">
                <span>{fullYear} Auto Manager</span>
                <span>Spring Boot + React</span>
            </footer>
        );
    }
}

export default Footer;
