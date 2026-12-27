# PAC dashboard

Source for the "Follow the PAC money" dashboard (work in progress).

- `page/`: layout, styles, behavior and the leopard header pattern.
- `data-scripts/`: scripts that pull records from the public FEC API and build the tables the page reads. They need an `FEC_API_KEY` environment variable.

The data files are left out because they list individual donors by name and employer.
