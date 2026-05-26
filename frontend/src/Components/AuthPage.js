import React from 'react';
import { Alert, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faRightToBracket, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import api from '../api';

class AuthPage extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            name: '',
            email: '',
            password: '',
            loading: false,
            error: ''
        };
    }

    handleChange = (event) => {
        this.setState({ [event.target.name]: event.target.value });
    };

    submit = (event) => {
        event.preventDefault();
        const isSignup = this.props.mode === 'signup';

        this.setState({ loading: true, error: '' });

        api.post(isSignup ? '/auth/signup' : '/auth/login', {
            name: this.state.name,
            email: this.state.email,
            password: this.state.password
        })
            .then(response => {
                this.props.onAuth(response.data);
                this.props.history.push('/');
            })
            .catch(error => {
                const message = error.response && error.response.status === 401
                    ? 'Email ou mot de passe incorrect.'
                    : 'Impossible de terminer cette operation.';

                this.setState({ loading: false, error: message });
            });
    };

    render() {
        const isSignup = this.props.mode === 'signup';

        return (
            <Row className="auth-layout align-items-center">
                <Col lg={6}>
                    <div className="auth-copy">
                        <p className="eyebrow">Espace equipe</p>
                        <h1>{isSignup ? 'Creez votre acces' : 'Connectez-vous'}</h1>
                        <p>
                            Suivez votre inventaire, attribuez chaque vehicule a un proprietaire et gardez les donnees synchronisees avec le backend Dockerise.
                        </p>
                    </div>
                </Col>
                <Col lg={5}>
                    <Card className="surface-card auth-card">
                        <Card.Header className="surface-card-header">
                            <FontAwesomeIcon icon={isSignup ? faUserPlus : faRightToBracket} />
                            <span>{isSignup ? 'Sign up' : 'Login'}</span>
                        </Card.Header>
                        <Card.Body>
                            {this.state.error && <Alert variant="danger">{this.state.error}</Alert>}
                            <Form onSubmit={this.submit}>
                                {isSignup && (
                                    <Form.Group className="mb-3">
                                        <Form.Label>Nom complet</Form.Label>
                                        <Form.Control required name="name" value={this.state.name} onChange={this.handleChange} placeholder="Votre nom" />
                                    </Form.Group>
                                )}
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control required type="email" name="email" value={this.state.email} onChange={this.handleChange} placeholder="email@exemple.com" />
                                </Form.Group>
                                <Form.Group className="mb-4">
                                    <Form.Label>Mot de passe</Form.Label>
                                    <Form.Control required minLength={4} type="password" name="password" value={this.state.password} onChange={this.handleChange} placeholder="••••••••" />
                                </Form.Group>
                                <Button type="submit" className="btn-modern w-100" disabled={this.state.loading}>
                                    {this.state.loading ? <Spinner animation="border" size="sm" /> : <FontAwesomeIcon icon={isSignup ? faUserPlus : faRightToBracket} />}
                                    {isSignup ? 'Creer le compte' : 'Se connecter'}
                                </Button>
                            </Form>
                            <div className="auth-switch">
                                {isSignup ? (
                                    <Link to="/login">J'ai deja un compte</Link>
                                ) : (
                                    <Link to="/signup">Creer un nouveau compte</Link>
                                )}
                            </div>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        );
    }
}

export default AuthPage;
