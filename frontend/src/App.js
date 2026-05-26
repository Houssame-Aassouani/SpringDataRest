import React from 'react';
import './App.css';
import { Container } from 'react-bootstrap';
import { BrowserRouter as Router, Switch, Route, Redirect } from 'react-router-dom';
import NavigationBar from './Components/NavigationBar';
import Bienvenue from './Components/Bienvenue';
import Voiture from './Components/Voiture';
import VoitureListe from './Components/VoitureListe';
import AuthPage from './Components/AuthPage';

class App extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            theme: localStorage.getItem('autoManagerTheme') || 'light',
            user: JSON.parse(localStorage.getItem('autoManagerUser') || 'null')
        };
    }

    setUser = (user) => {
        localStorage.setItem('autoManagerUser', JSON.stringify(user));
        this.setState({ user });
    };

    logout = () => {
        localStorage.removeItem('autoManagerUser');
        this.setState({ user: null });
    };

    toggleTheme = () => {
        const theme = this.state.theme === 'light' ? 'dark' : 'light';
        localStorage.setItem('autoManagerTheme', theme);
        this.setState({ theme });
    };

    render() {
        return (
            <Router>
                <div className={`app-shell theme-${this.state.theme}`}>
                    <NavigationBar
                        user={this.state.user}
                        theme={this.state.theme}
                        onLogout={this.logout}
                        onToggleTheme={this.toggleTheme}
                    />
                    <main className="app-main">
                        <Container fluid className="app-container">
                            <Switch>
                                <Route path="/" exact component={Bienvenue} />
                                <Route path="/add" exact component={Voiture} />
                                <Route path="/edit/:id" exact component={Voiture} />
                                <Route path="/list" exact component={VoitureListe} />
                                <Route path="/login" exact render={(props) => <AuthPage {...props} mode="login" onAuth={this.setUser} />} />
                                <Route path="/signup" exact render={(props) => <AuthPage {...props} mode="signup" onAuth={this.setUser} />} />
                                <Redirect to="/" />
                            </Switch>
                        </Container>
                    </main>
                </div>
            </Router>
        );
    }
}

export default App;
