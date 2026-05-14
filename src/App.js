/**
 * © Copyright IBM Corp. 2020 All Rights Reserved
 *   Project name: JSONata
 *   This project is licensed under the MIT License, see LICENSE
 */

import React from 'react';
import './exerciser.css';
import './externalLibsComponent.css';
import {BrowserRouter, Routes, Route, useParams} from 'react-router-dom';
import Exerciser from './Exerciser';

// React Router v6: Wrapper component to use useParams hook
function ExerciserWithParams() {
    const { id } = useParams();
    return <Exerciser data={id || null} />;
}

// React Router v6: Convert to functional component
function App() {
    return (
        <BrowserRouter basename={process.env.PUBLIC_URL}>
            <div className="App">
                <main>
                    {/* React Router v6: Use Routes wrapper and element prop */}
                    <Routes>
                        <Route path="/:id" element={<ExerciserWithParams />} />
                        <Route path="/" element={<Exerciser data={null} />} />
                    </Routes>
                </main>
            </div>
        </BrowserRouter>
    );
}

export default App;
