import React, { useState } from "react";

function IncText(increment: number) {
	switch(increment) {
		case -1: return "-";
		case 1: return "+";
		default: return (increment > 0 ? "+" : "") + increment.toString();
	}
}

function Player() {
	const [points, setPoints] = useState(0);
	const [newPoints, setNewPoints] = useState(0);
	const [lastTimer, setLastTimer] = useState(0);
	const [rounds, setRounds] = useState([] as number[]);

	function IncButton(increment: number) {
		return(
			<button onClick={() => {
				setPoints(p => p + increment)
				setNewPoints(p => p + increment)
				if(lastTimer) clearTimeout(lastTimer);
				setLastTimer(setTimeout(() => 
					{
					setRounds(r => [...r, newPoints]);
					console.log(newPoints);
					if(rounds.length > 5) setRounds(r => r.slice(1));
					// setNewPoints(0);
				}
				, 2000));
				}}>
				{ IncText(increment) }
			</button>)
	}

	return(
		// <div style="position: relative;">
		<div >
			<div id="rounds" className="overflow-right">{rounds.join('   ')}</div>
			<table>
				<tbody>
				<tr>
					<td>{IncButton(-1)}</td>
					<td>{points}
						{/* if(0 != newPoints) { */}
							{/* <div id="overlay">{newPoints}</div> */}
						{/* } */}
						</td>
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
			</table>
		</div>
	)	
}

export default function App() {
	return (
		<div>
			<Player />
			<p></p>
			<Player />
		</div>
	)
}

