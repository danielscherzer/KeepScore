import React, { useState, useRef, useEffect } from "react";

function IncText(increment: number): string {
	return (increment > 0 ? "+" : "") + increment.toString();
}

function IncButtonText(increment: number): string {
	switch (increment) {
		case -1: return "-";
		case 1: return "+";
		default: return IncText(increment);
	}
}

function getInitialState(name: string, defaultValue: any): any {
	const item = localStorage.getItem(name)
	return item ? JSON.parse(item) : defaultValue
}

function Player(id: string): React.JSX.Element {
	const [player, setPlayer] = useState(getInitialState(id + 'player', 'Player ' + id));
	const [points, setPoints] = useState(getInitialState(id + 'points', 0));
	const [newPoints, setNewPoints] = useState(0);
	const [rounds, setRounds] = useState(getInitialState(id + 'rounds', [] as number[]));
	const timeOutRef = useRef(0);

	useEffect(() => { localStorage.setItem(id + 'player', JSON.stringify(player)) }, [player])
	useEffect(() => { localStorage.setItem(id + 'points', JSON.stringify(points)) }, [points])
	useEffect(() => { localStorage.setItem(id + 'rounds', JSON.stringify(rounds)) }, [rounds])

	function IncButton(increment: number): React.JSX.Element {
		return (
			<button onClick= { () => {
				setPoints((p: number) => p + increment)
				setNewPoints(p => {
					const updated = p + increment;
					if (timeOutRef.current) clearTimeout(timeOutRef.current);
					timeOutRef.current = setTimeout(() => {
						let newRounds = [...rounds, updated];
						// newRounds = newRounds.slice(-5); // Keep only the last 5 rounds
						setRounds(newRounds);
						setNewPoints(0);
					}, 2000);
					return updated;
				})
			}}>
				{IncButtonText(increment)}
			</button>)
	}

	function Overlay() {
		if (0 == newPoints) return null;
		const className = newPoints > 0 ? "overlay" : "overlay negative";
		return (<div className={className}>{IncText(newPoints)}</div>);
	}

	function LastRound() {
		return 0 == rounds.length ? "" : `${rounds.length}. ${IncText(rounds.at(-1))}`;
		// 0 == rounds.length ? "1. round" : rounds.join('   ');
	}

	function Rounds() {
		0 == rounds.length ? "1. round" : rounds.join('   ');
	}

	return (
		<div className="vertical-stack">
			<div className="grid-row-2">
				<input type="text" value={player} onChange={(e) => setPlayer(e.target.value)} />
				<div className="single-line right-aligned-gray">{LastRound()}</div>

			</div>
			<div className="grid-row-3">
				<div>{IncButton(-1)}</div>
				<div className="points">
					{points}
					{Overlay()}
					<div className="dropdown-content">
						<button onClick={() => {
							setPoints(0);
							setRounds([]);
						}}>
							Reset
						</button>
					</div>
				</div>
				<div>{IncButton(1)}</div>
			</div>
			<div className="grid-row-4">
				<div>{IncButton(-10)}</div>
				<div>{IncButton(-5)}</div>
				<div>{IncButton(5)}</div>
				<div>{IncButton(10)}</div>
			</div>
		</div>
	)
}

export default function App() {
	return (
		<div>
			{Player("1")}
			{Player("2")}
			{Player("3")}
			{/* {Player("4")} */}
		</div>
	)
}

