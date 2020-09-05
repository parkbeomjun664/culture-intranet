<script>
import {Line} from 'vue-chartjs'
import { mapState } from 'vuex'
import axios from '../../js/axios';

export default {
    name: 'LineChart',
    extends: Line,
    props: ["datacollection2", "options2"],
    mounted(){
        this.renderChart(this.datacollection2, this.options2);
    },
    watch: {
        datacollection2(to){
            this.renderChart(this.datacollection2, this.options2);
        },
        options2(){
            this.renderChart(this.datacollection2, this.options2);
        }
    }
}
</script>