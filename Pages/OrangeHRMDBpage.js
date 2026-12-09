export class OrangeHRMDBpage {

    constructor(page) {
        this.page = page;

        // Dashboard heading
        this.dashboardheading = page.getByRole('heading', { name: 'Dashboard' });

        // Dashboard widgets
        this.timeatworktxt = page.getByText('Time at Work');
        this.myactionstxt = page.getByText('My Actions');
        this.Quicklaunchtxt = page.getByText('Quick Launch');
    }
}