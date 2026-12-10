import { type FormEvent, useId, useState } from "react";

export function Newsletter() {
	const inputId = useId();
	const statusId = useId();
	const [email, setEmail] = useState("");
	const [status, setStatus] = useState<{
		type: "error" | "success";
		message: string;
	} | null>(null);

	const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
		event.preventDefault();
		if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
			setStatus({
				type: "error",
				message: "Enter a valid email address to join the list.",
			});
			return;
		}
		setStatus({
			type: "success",
			message:
				"You're on the list. The next letter goes out at the end of the month.",
		});
		setEmail("");
	};

	return (
		<section className="newsletter" aria-labelledby="newsletter-title">
			<div className="container newsletter-grid">
				<div className="newsletter-copy">
					<h2 id="newsletter-title">Notes on cloth and cut</h2>
					<p>
						One letter a month. New pieces, mill visits, and what we are making
						next.
					</p>
				</div>
				<form className="newsletter-form" onSubmit={handleSubmit} noValidate>
					<label htmlFor={inputId}>Email</label>
					<div className="newsletter-controls">
						<input
							id={inputId}
							name="email"
							type="email"
							autoComplete="email"
							value={email}
							onChange={(event) => {
								setEmail(event.target.value);
								if (status) setStatus(null);
							}}
							aria-invalid={status?.type === "error"}
							aria-describedby={status ? statusId : undefined}
							placeholder="you@example.com"
						/>
						<button type="submit" className="button">
							Join the list
						</button>
					</div>
					<output
						id={statusId}
						className={
							status?.type === "error" ? "form-status is-error" : "form-status"
						}
						aria-live="polite"
					>
						{status?.message ?? ""}
					</output>
				</form>
			</div>
		</section>
	);
}
