import React from 'react';
import { Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
    faCarSide,
    faChartLine,
    faClipboardList,
    faMoon,
    faPlus,
    faRightFromBracket,
    faRightToBracket,
    faSun,
    faUserPlus
} from '@fortawesome/free-solid-svg-icons';
import { Link, NavLink } from 'react-router-dom';

class NavigationBar extends React.Component {
    renderUserBlock() {
        if (!this.props.user) {
            return (
                <div className="sidebar-auth">
                    <Link to="/login" className="btn btn-primary btn-modern">
                        <FontAwesomeIcon icon={faRightToBracket} /> Login
                    </Link>
                    <Link to="/signup" className="btn btn-outline-secondary btn-modern">
                        <FontAwesomeIcon icon={faUserPlus} /> Sign up
                    </Link>
                </div>
            );
        }

        return (
            <div className="user-card">
                <div className="user-avatar">{this.props.user.name ? this.props.user.name.charAt(0).toUpperCase() : 'U'}</div>
                <div className="user-meta">
                    <strong>{this.props.user.name}</strong>
                    <span>{this.props.user.email}</span>
                </div>
                <Button variant="outline-secondary" className="icon-button" onClick={this.props.onLogout} title="Logout">
                    <FontAwesomeIcon icon={faRightFromBracket} />
                </Button>
            </div>
        );
    }

    render() {
        return (
            <aside className="app-sidebar">
                <Link to="/" className="brand-mark">
                    <span className="brand-icon">
                        <FontAwesomeIcon icon={faCarSide} />
                    </span>
                    <span>Auto Manager</span>
                </Link>

                <nav className="sidebar-nav">
                    <NavLink exact to="/" className="sidebar-link">
                        <FontAwesomeIcon icon={faChartLine} /> Dashboard
                    </NavLink>
                    <NavLink to="/list" className="sidebar-link">
                        <FontAwesomeIcon icon={faClipboardList} /> Inventaire
                    </NavLink>
                    <NavLink to="/add" className="sidebar-link">
                        <FontAwesomeIcon icon={faPlus} /> Ajouter
                    </NavLink>
                </nav>

                <div className="sidebar-spacer" />

                <Button variant="outline-secondary" className="theme-toggle" onClick={this.props.onToggleTheme}>
                    <FontAwesomeIcon icon={this.props.theme === 'light' ? faMoon : faSun} />
                    {this.props.theme === 'light' ? 'Dark mode' : 'Light mode'}
                </Button>

                {this.renderUserBlock()}
            </aside>
        );
    }
}

export default NavigationBar;
