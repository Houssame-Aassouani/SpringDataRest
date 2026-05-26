import React, { Component } from 'react';
import { Alert, Badge, Button, ButtonGroup, Card, Col, Form, Row, Spinner, Table } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCarSide, faEdit, faPlus, faSearch, faSyncAlt, faTrash, faUser } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import api from '../api';
import MyToast from './myToast';

export default class VoitureListe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            voitures: [],
            show: false,
            loading: true,
            error: '',
            search: ''
        };
    }

    componentDidMount() {
        this.findAllVoitures();
    }

    findAllVoitures = () => {
        this.setState({ loading: true, error: '' });

        api.get('/voitures')
            .then(response => {
                this.setState({ voitures: response.data || [], loading: false });
            })
            .catch(() => {
                this.setState({
                    loading: false,
                    error: 'Impossible de charger les vehicules. Verifiez que le backend est lance sur le port 8081.'
                });
            });
    };

    deleteVoiture = (voitureId) => {
        api.delete(`/voitures/${voitureId}`)
            .then(() => {
                this.setState({
                    show: true,
                    voitures: this.state.voitures.filter(v => v.id !== voitureId)
                });
                setTimeout(() => this.setState({ show: false }), 3000);
            })
            .catch(() => {
                this.setState({ error: 'La suppression du vehicule a echoue.' });
            });
    };

    getFilteredVoitures() {
        const query = this.state.search.trim().toLowerCase();
        if (!query) {
            return this.state.voitures;
        }

        return this.state.voitures.filter(voiture => {
            const owner = voiture.proprietaire ? `${voiture.proprietaire.prenom} ${voiture.proprietaire.nom}` : '';
            return [
                voiture.marque,
                voiture.modele,
                voiture.couleur,
                voiture.immatricule,
                voiture.annee,
                voiture.prix,
                owner
            ].join(' ').toLowerCase().includes(query);
        });
    }

    renderTableBody() {
        const voitures = this.getFilteredVoitures();

        if (this.state.loading) {
            return (
                <tr>
                    <td colSpan="8">
                        <div className="empty-state">
                            <Spinner animation="border" size="sm" />
                            <span>Chargement de l'inventaire...</span>
                        </div>
                    </td>
                </tr>
            );
        }

        if (voitures.length === 0) {
            return (
                <tr>
                    <td colSpan="8">
                        <div className="empty-state">
                            <FontAwesomeIcon icon={faCarSide} />
                            <span>Aucun vehicule ne correspond a votre recherche.</span>
                        </div>
                    </td>
                </tr>
            );
        }

        return voitures.map(voiture => (
            <tr key={voiture.id}>
                <td className="fw-semibold">{voiture.marque}</td>
                <td>{voiture.modele}</td>
                <td><Badge className="color-badge">{voiture.couleur}</Badge></td>
                <td><code className="plate-code">{voiture.immatricule}</code></td>
                <td>{voiture.annee}</td>
                <td className="price-cell">{Number(voiture.prix).toLocaleString()} MAD</td>
                <td>
                    {voiture.proprietaire ? (
                        <span className="owner-pill">
                            <FontAwesomeIcon icon={faUser} /> {voiture.proprietaire.prenom} {voiture.proprietaire.nom}
                        </span>
                    ) : (
                        <span className="muted-text">Non assigne</span>
                    )}
                </td>
                <td className="text-end">
                    <ButtonGroup size="sm">
                        <Link to={`/edit/${voiture.id}`} className="btn btn-outline-primary icon-action" title="Modifier">
                            <FontAwesomeIcon icon={faEdit} />
                        </Link>
                        <Button variant="outline-danger" className="icon-action" onClick={() => this.deleteVoiture(voiture.id)} title="Supprimer">
                            <FontAwesomeIcon icon={faTrash} />
                        </Button>
                    </ButtonGroup>
                </td>
            </tr>
        ));
    }

    render() {
        return (
            <div className="page-section">
                <div style={{ display: this.state.show ? 'block' : 'none' }}>
                    <MyToast show={this.state.show} message="Vehicule supprime avec succes." type="danger" />
                </div>

                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Parc automobile</p>
                        <h1>Inventaire des vehicules</h1>
                    </div>
                    <div className="heading-actions">
                        <Button variant="outline-secondary" className="btn-modern" onClick={this.findAllVoitures}>
                            <FontAwesomeIcon icon={faSyncAlt} /> Actualiser
                        </Button>
                        <Link to="/add" className="btn btn-primary btn-modern">
                            <FontAwesomeIcon icon={faPlus} /> Ajouter
                        </Link>
                    </div>
                </div>

                <Row className="metric-row">
                    <Col md={4}>
                        <div className="metric-card">
                            <span>Total vehicules</span>
                            <strong>{this.state.voitures.length}</strong>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="metric-card">
                            <span>Avec proprietaire</span>
                            <strong>{this.state.voitures.filter(v => v.proprietaire).length}</strong>
                        </div>
                    </Col>
                    <Col md={4}>
                        <div className="metric-card">
                            <span>Valeur stock</span>
                            <strong>{this.state.voitures.reduce((sum, v) => sum + Number(v.prix || 0), 0).toLocaleString()} MAD</strong>
                        </div>
                    </Col>
                </Row>

                {this.state.error && <Alert variant="danger">{this.state.error}</Alert>}

                <Card className="surface-card">
                    <Card.Header className="table-toolbar">
                        <div className="search-box">
                            <FontAwesomeIcon icon={faSearch} />
                            <Form.Control
                                value={this.state.search}
                                onChange={(event) => this.setState({ search: event.target.value })}
                                placeholder="Rechercher marque, matricule, proprietaire..."
                            />
                        </div>
                    </Card.Header>
                    <Card.Body className="p-0">
                        <div className="table-responsive">
                            <Table hover className="inventory-table mb-0">
                                <thead>
                                    <tr>
                                        <th>Marque</th>
                                        <th>Modele</th>
                                        <th>Couleur</th>
                                        <th>Immatriculation</th>
                                        <th>Annee</th>
                                        <th>Prix</th>
                                        <th>Proprietaire</th>
                                        <th className="text-end">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {this.renderTableBody()}
                                </tbody>
                            </Table>
                        </div>
                    </Card.Body>
                </Card>
            </div>
        );
    }
}
