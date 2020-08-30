<script>
import {Line} from 'vue-chartjs'
import { mapState } from 'vuex'
import axios from '../../js/axios';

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
                    backgroundColor: ["#f778cc", "#facd22"],
                    data: [40, 20, 30, 10],
                    fill: ""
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
        this.renderChart(this.chartdata, this.options);
    },
}
</script>