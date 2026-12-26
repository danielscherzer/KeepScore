import React, { useState, useRef } from "react";

function IncText(increment: number): string {
	switch(increment) {
		case -1: return "-";
		case 1: return "+";
		default: return (increment > 0 ? "+" : "") + increment.toString();
	}
}

function Player(): React.JSX.Element {
	const [points, setPoints] = useState(0);
	const [newPoints, setNewPoints] = useState(0);
	const [rounds, setRounds] = useState([] as number[]);
	const timeOutRef = useRef(0);

	function IncButton(increment: number): React.JSX.Element {
		return(
			<button onClick={() => {
				setPoints(p => p + increment)
				setNewPoints(p => {
					const updated = p + increment;
					if(timeOutRef.current) clearTimeout(timeOutRef.current);
					timeOutRef.current = setTimeout(() => 
						{
						setRounds(r => [...r, updated]);
						if(rounds.length > 5) setRounds(r => r.slice(1));
						setNewPoints(0);
					}
					, 2000);

					return updated;
				})
				}}>
				{ IncText(increment) }
			</button>)
	}

	function Overlay() {
		if (0 == newPoints) return null;
		const className = newPoints > 0 ? "overlay" : "overlay negative";
		return(<div className={className}>{newPoints}</div>);
	}

	function Rounds() {
		return 0 == rounds.length ? "rounds" : rounds.join('   ');
	}

	return(
		<div className="vertical-stack">
			<div className="overflow-right">{Rounds()}</div>
			<div className="grid-row-3">
				<div>{IncButton(-1)}</div>
				<div>{points}<div className="overflow-right">{Overlay()}</div></div>
				<div>{IncButton(1)}</div>
			</div>
			<div className="grid-row-4">
				<div>{IncButton(-10)}</div>
				<div>{IncButton(-5)}</div>
				<div>{IncButton(5)}</div>
				<div>{IncButton(10)}</div>
			</div>
			{/* <table>
				<tbody>
				<tr>
					<td>{IncButton(-1)}</td>
					<td>{points}{Overlay()}</td>
					<td>{IncButton(1)}</td>
				</tr>
				</tbody>
			</table>
			<table>
				<tbody>
				<tr>
					<td>{IncButton(-10)}</td>
					<td>{IncButton(-5)}</td>
					<td>{IncButton(5)}</td>
					<td>{IncButton(10)}</td>
				</tr>
				</tbody>
			</table> */}
		</div>
	)	
}

export default function App() {
	return (
		<div>
			<Player />
			<Player />
		</div>
	)
}

