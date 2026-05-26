import React, { Component } from 'react';
import { Alert, Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowLeft, faCheck, faEdit, faPlus, faRotateLeft, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import { Link } from 'react-router-dom';
import api from '../api';
import MyToast from './myToast';

export default class Voiture extends Component {
    initialState = {
        id: '',
        marque: '',
        modele: '',
        couleur: '',
        immatricule: '',
        annee: '',
        prix: '',
        proprietaireId: '',
        owners: [],
        newOwnerPrenom: '',
        newOwnerNom: '',
        showOwnerFields: false,
        show: false,
        saving: false,
        loading: false,
        error: ''
    };

    constructor(props) {
        super(props);
        this.state = this.initialState;
        this.voitureChange = this.voitureChange.bind(this);
        this.submitVoiture = this.submitVoiture.bind(this);
    }

    componentDidMount() {
        this.loadOwners();
        const voitureId = this.props.match.params.id;
        if (voitureId) {
            this.findVoitureById(voitureId);
        }
    }

    loadOwners = () => {
        api.get('/proprietaires')
            .then(response => this.setState({ owners: response.data || [] }))
            .catch(() => this.setState({ error: 'Impossible de charger les proprietaires.' }));
    };

    findVoitureById = (voitureId) => {
        this.setState({ loading: true, error: '' });

        api.get(`/voitures/${voitureId}`)
            .then(response => {
                const voiture = response.data;
                this.setState({
                    id: voiture.id,
                    marque: voiture.marque || '',
                    modele: voiture.modele || '',
                    couleur: voiture.couleur || '',
                    immatricule: voiture.immatricule || '',
                    annee: voiture.annee || '',
                    prix: voiture.prix || '',
                    proprietaireId: voiture.proprietaire ? String(voiture.proprietaire.id) : '',
                    loading: false
                });
            })
            .catch(() => {
                this.setState({
                    loading: false,
                    error: 'Impossible de charger ce vehicule.'
                });
            });
    };

    resetVoiture = () => {
        this.setState(() => ({
            ...this.initialState,
            id: this.state.id,
            owners: this.state.owners
        }));
    };

    createOwnerIfNeeded = () => {
        if (!this.state.showOwnerFields) {
            return Promise.resolve(this.state.proprietaireId || null);
        }

        return api.post('/proprietaires', {
            prenom: this.state.newOwnerPrenom.trim(),
            nom: this.state.newOwnerNom.trim()
        }).then(response => {
            const owner = response.data;
            this.setState({
                owners: [...this.state.owners, owner],
                proprietaireId: String(owner.id),
                showOwnerFields: false,
                newOwnerPrenom: '',
                newOwnerNom: ''
            });
            return owner.id;
        });
    };

    submitVoiture(event) {
        event.preventDefault();
        this.setState({ saving: true, error: '' });

        this.createOwnerIfNeeded()
            .then((ownerId) => {
                const voiture = {
                    marque: this.state.marque.trim(),
                    modele: this.state.modele.trim(),
                    couleur: this.state.couleur.trim(),
                    immatricule: this.state.immatricule.trim(),
                    annee: Number(this.state.annee),
                    prix: Number(this.state.prix),
                    proprietaireId: ownerId ? Number(ownerId) : null
                };

                const isEditMode = Boolean(this.state.id);
                return isEditMode
                    ? api.put(`/voitures/${this.state.id}`, voiture)
                    : api.post('/voitures', voiture);
            })
            .then(response => {
                const savedVoiture = response.data;
                const isEditMode = Boolean(this.state.id);

                this.setState(isEditMode
                    ? {
                        ...this.state,
                        id: savedVoiture.id,
                        marque: savedVoiture.marque || '',
                        modele: savedVoiture.modele || '',
                        couleur: savedVoiture.couleur || '',
                        immatricule: savedVoiture.immatricule || '',
                        annee: savedVoiture.annee || '',
                        prix: savedVoiture.prix || '',
                        proprietaireId: savedVoiture.proprietaire ? String(savedVoiture.proprietaire.id) : '',
                        show: true,
                        saving: false,
                        loading: false,
                        error: ''
                    }
                    : {
                        ...this.initialState,
                        owners: this.state.owners,
                        show: true,
                        saving: false
                    });

                setTimeout(() => this.setState({ show: false }), 3000);
            })
            .catch(error => {
                const message = error.response
                    ? `Erreur ${error.response.status}: l'enregistrement a echoue.`
                    : 'Impossible de joindre le backend sur http://localhost:8081.';

                this.setState({ saving: false, error: message });
            });
    }

    voitureChange(event) {
        this.setState({
            [event.target.name]: event.target.value
        });
    }

    renderOwnerFields() {
        if (!this.state.showOwnerFields) {
            return null;
        }

        return (
            <Row className="g-3 mt-1">
                <Form.Group as={Col} md={6}>
                    <Form.Label>Prenom proprietaire</Form.Label>
                    <Form.Control required name="newOwnerPrenom" value={this.state.newOwnerPrenom} onChange={this.voitureChange} placeholder="Ali" />
                </Form.Group>
                <Form.Group as={Col} md={6}>
                    <Form.Label>Nom proprietaire</Form.Label>
                    <Form.Control required name="newOwnerNom" value={this.state.newOwnerNom} onChange={this.voitureChange} placeholder="Hassan" />
                </Form.Group>
            </Row>
        );
    }

    render() {
        const { id, marque, modele, couleur, immatricule, annee, prix, proprietaireId, loading, saving, error } = this.state;
        const isEditMode = Boolean(id);

        return (
            <div className="page-section">
                <div style={{ display: this.state.show ? 'block' : 'none' }}>
                    <MyToast
                        show={this.state.show}
                        message={isEditMode ? 'Vehicule mis a jour avec succes.' : 'Vehicule enregistre avec succes.'}
                        type="success"
                    />
                </div>

                <div className="section-heading">
                    <div>
                        <p className="eyebrow">Gestion inventaire</p>
                        <h1>{isEditMode ? 'Modifier le vehicule' : 'Ajouter un vehicule'}</h1>
                    </div>
                    <Link to="/list" className="btn btn-outline-secondary btn-modern">
                        <FontAwesomeIcon icon={faArrowLeft} /> Inventaire
                    </Link>
                </div>

                <Card className="surface-card form-card">
                    <Card.Header className="surface-card-header">
                        <FontAwesomeIcon icon={isEditMode ? faEdit : faPlus} />
                        <span>{isEditMode ? 'Informations du vehicule' : 'Nouveau vehicule'}</span>
                    </Card.Header>

                    <Form onReset={this.resetVoiture} onSubmit={this.submitVoiture} id="voitureFormId">
                        <Card.Body>
                            {error && <Alert variant="danger">{error}</Alert>}

                            {loading ? (
                                <div className="empty-state">
                                    <Spinner animation="border" size="sm" />
                                    <span>Chargement du vehicule...</span>
                                </div>
                            ) : (
                                <>
                                    <Row className="g-3">
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Marque</Form.Label>
                                            <Form.Control required autoComplete="off" name="marque" value={marque} onChange={this.voitureChange} placeholder="Toyota" />
                                        </Form.Group>
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Modele</Form.Label>
                                            <Form.Control required autoComplete="off" name="modele" value={modele} onChange={this.voitureChange} placeholder="Corolla" />
                                        </Form.Group>
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Couleur</Form.Label>
                                            <Form.Control required autoComplete="off" name="couleur" value={couleur} onChange={this.voitureChange} placeholder="Grise" />
                                        </Form.Group>
                                    </Row>

                                    <Row className="g-3 mt-1">
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Immatriculation</Form.Label>
                                            <Form.Control required autoComplete="off" name="immatricule" value={immatricule} onChange={this.voitureChange} placeholder="A-1-9090" />
                                        </Form.Group>
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Annee</Form.Label>
                                            <Form.Control required min="1900" max="2100" autoComplete="off" type="number" name="annee" value={annee} onChange={this.voitureChange} placeholder="2018" />
                                        </Form.Group>
                                        <Form.Group as={Col} md={4}>
                                            <Form.Label>Prix (MAD)</Form.Label>
                                            <Form.Control required min="0" autoComplete="off" type="number" name="prix" value={prix} onChange={this.voitureChange} placeholder="95000" />
                                        </Form.Group>
                                    </Row>

                                    <div className="form-divider" />

                                    <Row className="g-3 align-items-end">
                                        <Form.Group as={Col} lg={8}>
                                            <Form.Label>Proprietaire</Form.Label>
                                            <Form.Select
                                                disabled={this.state.showOwnerFields}
                                                name="proprietaireId"
                                                value={proprietaireId}
                                                onChange={this.voitureChange}
                                            >
                                                <option value="">Sans proprietaire</option>
                                                {this.state.owners.map(owner => (
                                                    <option key={owner.id} value={owner.id}>{owner.prenom} {owner.nom}</option>
                                                ))}
                                            </Form.Select>
                                        </Form.Group>
                                        <Col lg={4}>
                                            <Button
                                                type="button"
                                                variant={this.state.showOwnerFields ? 'secondary' : 'outline-primary'}
                                                className="btn-modern w-100"
                                                onClick={() => this.setState({ showOwnerFields: !this.state.showOwnerFields, proprietaireId: '' })}
                                            >
                                                <FontAwesomeIcon icon={faUserPlus} />
                                                {this.state.showOwnerFields ? 'Choisir existant' : 'Nouveau proprietaire'}
                                            </Button>
                                        </Col>
                                    </Row>

                                    {this.renderOwnerFields()}
                                </>
                            )}
                        </Card.Body>

                        <Card.Footer className="form-actions">
                            <Button variant="primary" type="submit" className="btn-modern" disabled={loading || saving}>
                                {saving ? <Spinner animation="border" size="sm" /> : <FontAwesomeIcon icon={faCheck} />}
                                {isEditMode ? 'Mettre a jour' : 'Enregistrer'}
                            </Button>

                            <Button variant="outline-secondary" type="reset" className="btn-modern" disabled={loading || saving}>
                                <FontAwesomeIcon icon={faRotateLeft} /> Reinitialiser
                            </Button>
                        </Card.Footer>
                    </Form>
                </Card>
            </div>
        );
    }
}
