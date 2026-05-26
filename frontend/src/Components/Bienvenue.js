import React from 'react';
import { Col, Row, Card } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCar, faChartLine, faClipboardList, faPlus, faShieldHalved, faUsers, faMoneyBillWave, faCalendar } from '@fortawesome/free-solid-svg-icons';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';

const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip" style={{
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                padding: '12px',
                border: '1px solid #e0e0e0',
                borderRadius: '8px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
                fontSize: '14px',
                color: '#333'
            }}>
                <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{label}</p>
                {payload.map((entry, index) => (
                    <p key={index} style={{ margin: '4px 0', color: entry.color }}>
                        {entry.name}: {entry.value}
                    </p>
                ))}
            </div>
        );
    }
    return null;
};

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

// Color mapping for French color names to actual colors
const COLOR_MAP = {
    'Noire': '#000000',
    'Rouge': '#FF0000',
    'Bleu': '#0000FF',
    'Grise': '#808080',
    'Blanche': '#FFFFFF',
    'Verte': '#008000',
    'Jaune': '#FFFF00',
    'Orange': '#FFA500',
    'Violette': '#800080',
    'Rose': '#FFC0CB',
    'Marron': '#8B4513',
    'Beige': '#F5F5DC'
};

class Bienvenue extends React.Component {
    state = {
        statistics: null,
        loading: true,
        error: null
    };

    componentDidMount() {
        this.fetchStatistics();
    }

    fetchStatistics = async () => {
        try {
            const response = await axios.get('http://localhost:8081/statistics');
            this.setState({ statistics: response.data, loading: false });
        } catch (error) {
            this.setState({ error: error.message, loading: false });
        }
    };

    render() {
        const { statistics, loading, error } = this.state;

        // Prepare chart data
        const marqueData = statistics ? Object.entries(statistics.voituresParMarque).map(([name, value]) => ({ name, value })) : [];
        const couleurData = statistics ? Object.entries(statistics.voituresParCouleur).map(([name, value]) => ({ name, value })) : [];
        const anneeData = statistics ? Object.entries(statistics.voituresParAnnee)
            .map(([name, value]) => ({ name: parseInt(name), value }))
            .sort((a, b) => a.name - b.name) : [];

        return (
            <div className="dashboard-grid">
                <section className="hero-panel">
                    <div>
                        <p className="eyebrow">Gestion de parc automobile</p>
                        <h1>Auto Manager</h1>
                        <p className="home-copy">
                            Pilotez votre inventaire, reliez chaque vehicule a son proprietaire.
                        </p>
                        <div className="home-actions">
                            <Link to="/list" className="btn btn-primary btn-modern">
                                <FontAwesomeIcon icon={faClipboardList} /> Ouvrir l'inventaire
                            </Link>
                            <Link to="/add" className="btn btn-outline-secondary btn-modern">
                                <FontAwesomeIcon icon={faPlus} /> Ajouter un vehicule
                            </Link>
                        </div>
                    </div>
                    <div className="hero-visual" aria-hidden="true">
                        <FontAwesomeIcon icon={faCar} />
                    </div>
                </section>

                {loading ? (
                    <div className="text-center py-5">
                        <p>Chargement des statistiques...</p>
                    </div>
                ) : error ? (
                    <div className="alert alert-danger">
                        Erreur: {error}
                    </div>
                ) : statistics && (
                    <>
                        {/* Statistics Cards */}
                        <Row className="g-3 mb-4">
                            <Col lg={3} md={6}>
                                <Card className="stat-card">
                                    <Card.Body>
                                        <div className="stat-icon">
                                            <FontAwesomeIcon icon={faCar} />
                                        </div>
                                        <div className="stat-content">
                                            <h3>{statistics.totalVoitures}</h3>
                                            <p>Total Voitures</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6}>
                                <Card className="stat-card">
                                    <Card.Body>
                                        <div className="stat-icon">
                                            <FontAwesomeIcon icon={faUsers} />
                                        </div>
                                        <div className="stat-content">
                                            <h3>{statistics.totalProprietaires}</h3>
                                            <p>Proprietaires</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6}>
                                <Card className="stat-card">
                                    <Card.Body>
                                        <div className="stat-icon">
                                            <FontAwesomeIcon icon={faMoneyBillWave} />
                                        </div>
                                        <div className="stat-content">
                                            <h3>{Math.round(statistics.prixMoyen).toLocaleString()} DH</h3>
                                            <p>Prix Moyen</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={3} md={6}>
                                <Card className="stat-card">
                                    <Card.Body>
                                        <div className="stat-icon">
                                            <FontAwesomeIcon icon={faCalendar} />
                                        </div>
                                        <div className="stat-content">
                                            <h3>{statistics.anneeMoyenne}</h3>
                                            <p>Annee Moyenne</p>
                                        </div>
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>

                        {/* Charts */}
                        <Row className="g-3 mb-4">
                            <Col lg={6}>
                                <Card className="chart-card">
                                    <Card.Header>
                                        <h5>Voitures par Marque</h5>
                                    </Card.Header>
                                    <Card.Body>
                                        {marqueData.length > 0 ? (
                                            <ResponsiveContainer width="100%" height={300}>
                                                <BarChart data={marqueData}>
                                                    <CartesianGrid strokeDasharray="3 3" />
                                                    <XAxis dataKey="name" />
                                                    <YAxis />
                                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(136, 132, 216, 0.1)' }} />
                                                    <Legend />
                                                    <Bar dataKey="value" fill="#8884d8" radius={[8, 8, 0, 0]}>
                                                    </Bar>
                                                </BarChart>
                                            </ResponsiveContainer>
                                        ) : (
                                            <p className="text-center text-muted">Aucune donnée disponible</p>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                            <Col lg={6}>
                                <Card className="chart-card">
                                    <Card.Header>
                                        <h5>Voitures par Couleur</h5>
                                    </Card.Header>
                                    <Card.Body>
                                        {couleurData.length > 0 ? (
                                            <ResponsiveContainer width="100%" height={300}>
                                                <PieChart>
                                                    <Pie
                                                        data={couleurData}
                                                        cx="50%"
                                                        cy="50%"
                                                        labelLine={false}
                                                        label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                                        outerRadius={80}
                                                        fill="#8884d8"
                                                        dataKey="value"
                                                    >
                                                        {couleurData.map((entry, index) => (
                                                            <Cell key={`cell-${index}`} fill={COLOR_MAP[entry.name] || COLORS[index % COLORS.length]} />
                                                        ))}
                                                    </Pie>
                                                    <Tooltip content={<CustomTooltip />} />
                                                </PieChart>
                                            </ResponsiveContainer>
                                        ) : (
                                            <p className="text-center text-muted">Aucune donnée disponible</p>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>

                        <Row className="g-3">
                            <Col lg={12}>
                                <Card className="chart-card">
                                    <Card.Header>
                                        <h5>Voitures par Année</h5>
                                    </Card.Header>
                                    <Card.Body>
                                        {anneeData.length > 0 ? (
                                            <ResponsiveContainer width="100%" height={300}>
                                                <BarChart data={anneeData}>
                                                    <CartesianGrid strokeDasharray="3 3" />
                                                    <XAxis dataKey="name" />
                                                    <YAxis />
                                                    <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(136, 132, 216, 0.1)' }} />
                                                    <Legend />
                                                    <Bar dataKey="value" fill="#8884d8" radius={[8, 8, 0, 0]}>
                                                    </Bar>
                                                </BarChart>
                                            </ResponsiveContainer>
                                        ) : (
                                            <p className="text-center text-muted">Aucune donnée disponible</p>
                                        )}
                                    </Card.Body>
                                </Card>
                            </Col>
                        </Row>
                    </>
                )}

                <Row className="g-3 mt-4">
                    <Col lg={4}>
                        <div className="feature-tile">
                            <FontAwesomeIcon icon={faChartLine} />
                            <strong>Suivi clair</strong>
                            <span>Tableau de bord, recherche et indicateurs de stock.</span>
                        </div>
                    </Col>
                    <Col lg={4}>
                        <div className="feature-tile">
                            <FontAwesomeIcon icon={faShieldHalved} />
                            <strong>Acces equipe</strong>
                            <span>Comptes bien sauvegardés.</span>
                        </div>
                    </Col>
                    <Col lg={4}>
                        <div className="feature-tile">
                            <FontAwesomeIcon icon={faCar} />
                            <strong>Proprietaires</strong>
                            <span>Affectation directe au moment de creer un vehicule.</span>
                        </div>
                    </Col>
                </Row>
            </div>
        );
    }
}

export default Bienvenue;
