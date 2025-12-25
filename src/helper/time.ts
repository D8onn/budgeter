function getLocalTime() {
	const now = new Date();
	const formatter = new Intl.DateTimeFormat("en-US", {
		month: "2-digit",
		day: "2-digit",
		year: "numeric",
		hour: "2-digit",
		minute: "2-digit",
		hour12: true,
	});

	return formatter.format(now);
}

function getMonthYear() {
	const now = new Date();
	const formatter = new Intl.DateTimeFormat("en-US", {
		month: "2-digit",
		year: "numeric",
	});

	return formatter.format(now);
}

export { getLocalTime, getMonthYear };
