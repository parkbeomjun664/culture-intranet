<script>
import {Line} from 'vue-chartjs'

export default {
    name: 'LineChart',
    extends: Line,
    data(){
        return{
            chartdata: {
            labels: ['January', 'February', 'March', "April"],
            datasets: [
                {
                    label: 'Data One',
                    backgroundColor: '#000000',
                    data: [40, 20, 30, 10]
                }
            ]
        },
            options: {
                responsive: true,
                maintainAspectRatio: false
            }
        }
    },
    mounted(){
        this.renderChart(this.chartdata, this.options)
    }
}
</script>