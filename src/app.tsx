import React, { useState, useRef, useEffect } from "react";

function IncText(increment: number): string {
	switch (increment) {
		case -1: return "-";
		case 1: return "+";
		default: return (increment > 0 ? "+" : "") + increment.toString();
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
			<button onClick={() => {
				setPoints((p: number) => p + increment)
				setNewPoints(p => {
					const updated = p + increment;
					if (timeOutRef.current) clearTimeout(timeOutRef.current);
					timeOutRef.current = setTimeout(() => {
						let newRounds = [...rounds, updated];
						if (rounds.length > 5) newRounds = newRounds.slice(1);
						setRounds(newRounds);
						setNewPoints(0);
					}
						, 2000);

					return updated;
				})
			}}>
				{IncText(increment)}
			</button>)
	}

	function Overlay() {
		if (0 == newPoints) return null;
		const className = newPoints > 0 ? "overlay" : "overlay negative";
		return (<div className={className}>{newPoints}</div>);
	}

	function Rounds() {
		return 0 == rounds.length ? "1. round" : rounds.join('   ');
	}

	return (
		<div className="vertical-stack">
			<div className="justify-space-between">
				<input type="text" value={player} onChange={(e) => setPlayer(e.target.value)} />
				<div className="overflow-right">{Rounds()}</div>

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
		</div>
	)
}

